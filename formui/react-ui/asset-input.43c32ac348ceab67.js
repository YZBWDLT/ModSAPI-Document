'use strict'

// 只处理用户选中的本地文件。保留原始路径，另外提供无须在 Python 内解码的像素。
async function prepareAssets(files, scale = 4, signal) {
    const assets = Object.create(null)
    const names = new Set()
    let bytes = 0, pixels = 0
    for (const file of files) {
        signal?.throwIfAborted()
        const parts = file.webkitRelativePath ? file.webkitRelativePath.split('/').slice(1) : [file.name]
        const name = parts.join('/')
        if (!/\.(png|jpe?g|webp|bmp|svg|css)$/i.test(name)) continue
        if (parts.some(part => part === 'node_modules' || part === '.git')) continue
        if (parts.some(part => !part || part === '.' || part === '..' || part === '.formui-pixels' ||
            /[\x00-\x1f<>:"\\|?*#\/]/.test(part))) throw new Error('资源路径无效 ' + name)
        const key = name.normalize('NFC').toLowerCase()
        if (names.has(key)) throw new Error('资源重名，请按目录导入 ' + name)
        names.add(key)
        bytes += file.size
        if (bytes > 48 * 1024 * 1024 || names.size > 512) throw new Error('请分批导入，最多 512 个资源、48 MiB。')
        try {
            const source = new Uint8Array(await file.arrayBuffer())
            assets[name] = source
            if (/\.css$/i.test(name)) continue
            const svg = /\.svg$/i.test(name) ? checkedSVG(source, scale) : null
            if (svg) assets[name] = svg.source
            const image = svg ? await vectorImage(svg) : await bitmapImage(source, name)
            try {
                const w = image.width, h = image.height
                pixels += w * h
                if (!w || !h || w > 4096 || h > 4096) throw new Error('栅格化后每边最多 4096 像素')
                if (pixels > 16777216) throw new Error('导入的图片总像素超过 16777216')
                const canvas = document.createElement('canvas')
                canvas.width = w
                canvas.height = h
                const context = canvas.getContext('2d', {willReadFrequently: true})
                context.drawImage(image, 0, 0)
                const rgba = context.getImageData(0, 0, w, h).data
                const data = new Uint8Array(16 + rgba.length)
                const header = new DataView(data.buffer)
                header.setUint32(0, svg ? svg.width : w)
                header.setUint32(4, svg ? svg.height : h)
                header.setUint32(8, w)
                header.setUint32(12, h)
                data.set(rgba, 16)
                assets['.formui-pixels/' + name] = data
                canvas.width = canvas.height = 0
            } finally {
                if (!svg) image.close()
            }
        } catch (error) {
            throw new Error(name + ' · ' + error.message)
        }
    }
    return assets
}

function bitmapImage(source, name) {
    // 扩展名和文件头都须是位图。不能通过改名跳过 SVG 的静态检查。
    const ext = name.split('.').pop().toLowerCase()
    const signature = String.fromCharCode(...source.subarray(0, 12))
    const match = ext === 'png' ? signature.startsWith('\x89PNG\r\n\x1a\n') :
        ext === 'webp' ? signature.startsWith('RIFF') && signature.endsWith('WEBP') :
        ext === 'bmp' ? signature.startsWith('BM') : signature.startsWith('\xff\xd8\xff')
    if (!match) throw new Error('扩展名与图片格式不符')
    if (ext === 'png' && source.byteLength >= 24) {
        const header = new DataView(source.buffer)
        if (header.getUint32(16) > 4096 || header.getUint32(20) > 4096) {
            throw new Error('图片每边最多 4096 像素')
        }
    }
    return createImageBitmap(new Blob([source], {type: 'image/' + (ext === 'jpg' ? 'jpeg' : ext)}))
}

// 和离线工具一样，只允许静态矢量图形与文件内引用。外部地址绝不交给图片加载器。
function checkedSVG(bytes, scale) {
    const source = new TextDecoder('utf-8', {fatal: true}).decode(bytes)
    if (/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(source)) throw new Error('SVG 含有不支持的外部声明')
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml')
    const svg = doc.documentElement
    if (svg.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('SVG 格式无效')
    const xmlns = 'http://www.w3.org/2000/svg'
    for (const node of doc.getElementsByTagName('*')) {
        if ((node.namespaceURI && node.namespaceURI !== xmlns) ||
            /^(script|foreignObject|image|feImage|style|set|discard|animate.*|iframe|object|embed|link)$/i.test(node.localName)) {
            throw new Error('SVG 仅支持静态矢量图形，请先转换 ' + node.localName)
        }
        for (const attr of node.attributes) {
            if (attr.namespaceURI === 'http://www.w3.org/2000/xmlns/') continue
            const name = attr.localName
            const value = attr.value.trim()
            if (/^(on|src|base$)/i.test(name) || (/^href$/i.test(name) && !value.startsWith('#')) ||
                /\\|\/\*|@import|(?:https?|data|javascript|blob|file):|image-set\s*\(/i.test(value)) {
                throw new Error('SVG 禁止事件和外部资源引用')
            }
            const clean = value.replace(/url\(\s*['"]?(#[\w.:-]+)['"]?\s*\)/gi, 'url($1)')
            if (/url\s*\((?!#)/i.test(clean)) throw new Error('SVG 禁止外部资源引用')
            if (clean !== value) attr.value = clean
        }
    }
    if (!svg.namespaceURI) svg.setAttribute('xmlns', xmlns)
    const box = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number)
    const dimension = (key, fallback) => {
        const raw = svg.getAttribute(key) || ''
        const value = /^\s*(\d+(?:\.\d*)?|\.\d+)(?:px)?\s*$/i.exec(raw)
        return Math.round(value ? Number(value[1]) : fallback)
    }
    const width = dimension('width', box[2] ?? 300)
    const height = dimension('height', box[3] ?? 150)
    if (!Number.isInteger(scale) || scale < 1 || scale > 8 || !width || !height ||
        Math.min(width, height) < 1 || Math.max(width, height) * scale > 4096) {
        throw new Error('SVG 无效或栅格化后超过 4096 像素')
    }
    const xml = new XMLSerializer()
    const original = new TextEncoder().encode(xml.serializeToString(svg))
    if (!svg.hasAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height)
    svg.setAttribute('width', width * scale)
    svg.setAttribute('height', height * scale)
    return {width, height, source: original, xml: xml.serializeToString(svg).replace(/currentcolor/gi, '#ffffff')}
}

async function vectorImage(svg) {
    const image = new Image()
    const uri = URL.createObjectURL(new Blob([svg.xml], {type: 'image/svg+xml'}))
    try {
        image.src = uri
        await image.decode()
        return image
    } finally {
        URL.revokeObjectURL(uri)
    }
}
