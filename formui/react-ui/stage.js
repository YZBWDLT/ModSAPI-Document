'use strict'

// 编辑器只传递已转换的指令，预览页没有权限访问编辑器的 DOM。
function createPreview() {
    const get = id => document.getElementById(id)
    const panel = get('preview')
    const frame = get('frame')
    const canvas = get('canvas')
    const screen = get('screen')
    const viewport = get('viewport')
    const hint = get('hint')
    const expand = get('expand')
    const fonts = []
    let data, identity, ready = false, revision = 0
    let zoom = 0, scale = 1

    function size(center = false) {
        const w = canvas.clientWidth, h = canvas.clientHeight
        if (!w || !h) return
        const auto = viewport.value === 'auto'
        const [width, height] = auto ? [w, h] : viewport.value.split('x').map(Number)
        const fit = auto ? 1 : Math.min((w - 30) / width, (h - 30) / height)
        scale = zoom || Math.max(0.1, Math.floor(fit * 100) / 100)
        frame.width = width
        frame.height = height
        // 缩小用变换保留逻辑视口的整数尺寸，放大用 zoom 让文字按目标分辨率绘制。
        const sharp = scale >= 1 && CSS.supports('zoom', '1')
        frame.style.zoom = sharp ? scale : 1
        frame.style.transform = sharp ? 'none' : 'scale(' + scale + ')'
        screen.style.width = Math.round(width * scale) + 'px'
        screen.style.height = Math.round(height * scale) + 'px'
        get('fit').textContent = Math.round(scale * 100) + '%'
        get('fit').classList.toggle('auto', !zoom)
        get('zoomOut').disabled = scale <= .25
        get('zoomIn').disabled = scale >= 4
        if (center) {
            canvas.scrollLeft = (canvas.scrollWidth - w) / 2
            canvas.scrollTop = (canvas.scrollHeight - h) / 2
        }
    }

    function setZoom(value) {
        zoom = value
        size(true)
    }
    viewport.onchange = get('fit').onclick = () => setZoom(0)
    get('zoomIn').onclick = () => setZoom(Math.min(4, (Math.floor(scale * 4) + 1) / 4))
    get('zoomOut').onclick = () => setZoom(Math.max(.25, (Math.ceil(scale * 4) - 1) / 4))
    new ResizeObserver(() => size()).observe(canvas)
    const backgrounds = ['', 'checker', 'light', 'dark']
    get('backdrop').onclick = () => {
        screen.className = backgrounds[(backgrounds.indexOf(screen.className) + 1) % backgrounds.length]
    }

    function expanded(value) {
        if (panel.classList.contains('expanded') === value) return
        panel.classList.toggle('expanded', value)
        expand.setAttribute('aria-pressed', value)
        expand.title = value ? '收起预览 (Esc)' : '展开预览'
        expand.setAttribute('aria-label', expand.title)
        expand.querySelector('path').setAttribute('d', value ?
            'M8 2v6H2m10-6v6h6m-6 10v-6h6M8 18v-6H2' :
            'M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6')
        size(true)
    }
    expand.onclick = () => expanded(!panel.classList.contains('expanded'))
    window.addEventListener('keydown', e => {
        if (e.key === 'Escape') expanded(false)
    })

    function notice(message, retry = '') {
        get('notice').hidden = !message
        get('reason').textContent = message
        get('reopen').hidden = !retry
        get('reopen').textContent = retry
        screen.hidden = !!message
    }
    function send(type, detail) {
        frame.contentWindow.postMessage({type, revision, ...detail}, '*')
    }
    function reset() {
        if (!data) return
        revision++
        if (ready) send('load', {data})
        else notice('正在加载预览…')
    }
    let loading
    function boot() {
        frame.src = frame.dataset.preview || 'preview.html'
        clearTimeout(loading)
        loading = setTimeout(() => {
            if (!ready) notice('预览资源未加载，仍可查看和导出 JSON UI。', '重新加载')
        }, 12000)
    }
    get('reopen').onclick = () => {
        if (ready) reset()
        else {
            notice('正在加载预览…')
            boot()
        }
    }
    window.addEventListener('message', event => {
        if (event.source !== frame.contentWindow || !event.data) return
        const msg = event.data
        if (msg.type === 'ready') {
            clearTimeout(loading)
            ready = true
            for (const font of fonts) send('font', font)
            reset()
        } else if (msg.revision === revision) {
            if (msg.type === 'rendered') {
                notice('')
                hint.textContent = msg.hint || '浏览器预览 · 实际效果以游戏为准'
                size()
            }
            if (msg.type === 'close') notice('界面已关闭', '重新打开')
            if (msg.type === 'error') notice('预览失败\n' + msg.message, '重试')
            if (msg.type === 'escape') expanded(false)
        }
    })
    boot()
    // 仅加载站点自带的固定字体，预览页不能通过用户 CSS 下载外部资源。
    if (location.protocol !== 'file:') {
        for (const name of ['Ten', 'Seven']) {
            fetch('/fonts/Minecraft-' + name + '.otf').then(async response => {
                if (!response.ok) return
                const font = {name: 'Minecraft' + name, bytes: await response.arrayBuffer()}
                fonts.push(font)
                if (ready) send('font', font)
            }).catch(() => {})
        }
    }
    return {
        reset,
        collapse() { expanded(false) },
        clear() {
            revision++
            data = identity = null
            if (ready) send('clear')
        },
        load(program) {
            const next = JSON.stringify([program.entry, program.components])
            data = program
            if (identity === next && ready && get('notice').hidden) send('style', {css: data.css})
            else reset()
            identity = next
        }
    }
}
