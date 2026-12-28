'use strict'

// 所有来自组件的内容均按数据处理。标签、属性和事件分别限定可用范围。
const tags = new Set(('div span section main header footer nav article aside figure figcaption address ' +
    'button form fieldset legend label input textarea select option optgroup datalist output progress meter ' +
    'details summary dialog a ul ol li dl dt dd p br hr em strong b i s u small sup sub mark code pre kbd ' +
    'h1 h2 h3 h4 h5 h6 blockquote del font time table caption colgroup col thead tbody tfoot tr td th img item style').split(' '))
const attrs = new Set(('id class title role lang dir name type placeholder min max step maxlength minlength pattern ' +
    'for size rows cols rowspan colspan wrap tabindex width height alt autocomplete value list start ' +
    'inputmode draggable spellcheck translate popover popovertarget popovertargetaction').split(' '))
const flags = new Set(('hidden disabled required readonly checked selected multiple open reversed novalidate').split(' '))
const events = new Set(('click dblclick input change focus blur keydown keyup submit reset invalid toggle ' +
    'beforetoggle close cancel scroll wheel mouseenter mouseleave mousemove mousedown mouseup pointerdown ' +
    'pointerup pointermove pointercancel gotpointercapture lostpointercapture touchstart touchmove touchend touchcancel dragstart drag dragend').split(' '))
const unitless = new Set(('opacity z-index font-weight line-height scale flex flex-grow flex-shrink order ' +
    'grid-column grid-column-start grid-column-end grid-row grid-row-start grid-row-end aspect-ratio ' +
    'column-count animation-iteration-count tab-size zoom').split(' '))
const css = document.getElementById('css')
const keys = new WeakMap()
const bindings = new WeakMap()
let render, revision, queued, warnings, previousHint

function notify(type, detail) {
    if (parent !== window) parent.postMessage({type, revision, ...detail}, '*')
}

function displayError(error) {
    clear()
    notify('error', {message: error.message || '无法绘制此界面'})
}

function clear() {
    render = null
    queued = false
    previousHint = null
    css.textContent = ''
    document.body.replaceChildren()
}

function changed() {
    if (queued || !render) return
    queued = true
    queueMicrotask(paint)
}

function paint() {
    if (!render) return
    queued = false
    try {
        warnings = new Set()
        const tree = render()
        updateChildren(document.body, tree)
        const hint = [...warnings].join(' · ')
        if (hint !== previousHint) {
            notify('rendered', {hint})
            previousHint = hint
        }
    } catch (error) {
        displayError(error)
    }
}

function scalar(value) {
    return ['string', 'number', 'boolean'].includes(typeof value)
}

function setStyle(el, value) {
    if (typeof value === 'string') {
        el.style.cssText = value
        return
    }
    const next = new Map()
    for (const [key, part] of Object.entries(value || {})) {
        if (typeof part !== 'number' && typeof part !== 'string') continue
        const custom = key.startsWith('--')
        const prop = custom ? key : key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()).replace(/^ms-/, '-ms-')
        next.set(prop, typeof part === 'number' && !custom && !unitless.has(prop) ? part + 'px' : String(part))
    }
    for (const key of Array.from(el.style)) if (!next.has(key)) el.style.removeProperty(key)
    for (const [key, part] of next) el.style.setProperty(key, part)
}

function targetInfo(el) {
    return {
        id: el.id, type: el.type, name: el.name, value: el.value, checked: el.checked,
        dataset: {...el.dataset}
    }
}

function dispatch(event, handler, type = event.type) {
    if (!render) return
    const target = targetInfo(event.target)
    const currentTarget = targetInfo(event.currentTarget)
    const point = event.changedTouches?.[0] || event
    const rect = event.currentTarget.getBoundingClientRect()
    try {
        handler({
            type, target, currentTarget, value: target.value, checked: target.checked,
            eventPhase: event.eventPhase, oldState: event.oldState, newState: event.newState,
            key: event.key, code: event.code, button: event.button, buttons: event.buttons,
            altKey: event.altKey, ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, metaKey: event.metaKey,
            x: point.clientX, y: point.clientY, clientX: point.clientX, clientY: point.clientY,
            localX: point.clientX - rect.left, localY: point.clientY - rect.top,
            pointerId: event.pointerId, pointerType: event.pointerType,
            deltaX: event.deltaX, deltaY: event.deltaY,
            preventDefault: () => event.preventDefault(),
            stopPropagation: () => event.stopPropagation()
        })
    } catch (error) {
        displayError(error)
    }
}

function bind(el, props) {
    let listeners = bindings.get(el)
    if (!listeners) bindings.set(el, listeners = new Map())
    for (const [name, listener] of listeners) {
        if (typeof props[name] === 'function') continue
        el.removeEventListener(listener.type, listener.fire, listener.capture)
        if (listener.type === 'change') el.removeEventListener('input', listener.fire, listener.capture)
        listeners.delete(name)
    }
    for (const [name, value] of Object.entries(props)) {
        if (typeof value !== 'function' || !/^on/i.test(name)) continue
        const capture = /Capture$/.test(name)
        let type = name.slice(2, capture ? -7 : undefined).toLowerCase()
        if (type === 'doubleclick') type = 'dblclick'
        if (type === 'movein') type = 'mouseenter'
        if (type === 'moveout') type = 'mouseleave'
        if (!events.has(type)) continue
        const old = listeners.get(name)
        if (old) {
            old.callback = value
            continue
        }
        const listener = {type, capture, callback: value}
        listener.fire = e => dispatch(e, listener.callback)
        if (type === 'change') {
            // 普通文本框在输入时更新，滑动条、选择框等保留原生 change 时机。
            listener.fire = e => {
                const text = e.target.localName === 'textarea' ||
                    (e.target.localName === 'input' && !/^(checkbox|radio|range|color|date|time|month|week)$/.test(e.target.type))
                if (text === (e.type === 'input')) dispatch(e, listener.callback, 'change')
            }
            el.addEventListener('input', listener.fire, capture)
        }
        el.addEventListener(type, listener.fire, capture)
        listeners.set(name, listener)
    }
}

function applyProps(el, props) {
    const next = new Map()
    for (const [key, value] of Object.entries(props)) {
        if (!scalar(value)) continue
        const name = key === 'className' ? 'class' : key === 'htmlFor' ? 'for' : key.toLowerCase()
        if (name === 'type' && /^(file|image)$/i.test(value)) continue
        if (name === 'value' && /^(input|textarea|select)$/.test(el.localName)) continue
        if (name === 'checked') continue
        if (flags.has(name)) {
            if (value) next.set(name, '')
        } else if (attrs.has(name) || /^(aria|data)-[a-z0-9_.-]+$/.test(name)) {
            next.set(name, String(value))
        }
    }
    if (el.localName === 'img') {
        if (typeof props.src === 'string' && /^data:image\/(png|gif|jpeg|webp|avif);base64,/i.test(props.src)) {
            next.set('src', props.src)
        } else {
            next.set('data-missing', '')
            warnings.add('资源包图片以占位图显示')
        }
    }
    for (const name of el.getAttributeNames()) {
        if (name === 'open' && el.localName === 'details' && props.open == null) continue
        if (!next.has(name) && name !== 'style' && name !== 'data-glow') el.removeAttribute(name)
    }
    for (const [name, value] of next) if (el.getAttribute(name) !== value) el.setAttribute(name, value)
    if (props.style != null) setStyle(el, props.style)
    else el.removeAttribute('style')
    bind(el, props)
}

// 预览只用本地图示标出物品、数量与耐久，实际物品由资源包渲染。
const itemIcons = new WeakMap()
function item(el, props) {
    const stack = typeof props.item === 'object' && props.item || {}
    const id = props.itemName || stack.newItemName || stack.itemName || props.item
    const name = typeof id === 'string' ? id : 'item'
    const count = Number(props.count ?? stack.count ?? 1)
    const glow = props.isEnchanted ?? (stack.enchantData?.length || stack.modEnchantData?.length)
    warnings.add('物品图标为预览示意')
    el.title = name
    el.hidden = count <= 0 || !!props.hidden
    el.toggleAttribute('data-glow', !!glow)
    const max = Number(props.maxDurability)
    const ratio = Math.max(0, Math.min(1, Number(props.durability) / max))
    const current = JSON.stringify([name, count, max, ratio])
    if (current === itemIcons.get(el)) return
    itemIcons.set(el, current)
    const ns = 'http://www.w3.org/2000/svg'
    const icon = document.createElementNS(ns, 'svg')
    icon.setAttribute('viewBox', '0 0 16 16')
    const add = (fill, d) => {
        const path = document.createElementNS(ns, 'path')
        path.setAttribute('fill', fill)
        path.setAttribute('d', d)
        icon.append(path)
    }
    if (name.endsWith('_pickaxe')) {
        add('#533924', 'M1 13L10 4L12 6L3 15H1Z')
        add('#e4ad6b', 'M2 13L10 5L11 6L3 14Z')
        add('#0a5565', 'M3 2H10V3H12V4H13V6H14V8H15V13H12V10H11V8H9V6H7V5H3Z')
        add('#57e8ee', 'M4 3H10V4H12V6H13V8H14V12H13V10H12V8H11V7H10V6H9V5H7V4H4Z')
        add('#eeffff', 'M4 3H8V4H4ZM10 4H11V5H10Z')
    } else if (name.endsWith('diamond')) {
        add('#105567', 'M4 2H12L16 7L8 15L0 7Z')
        add('#84f6fc', 'M4 3H12L15 7H1Z')
        add('#1eb8d1', 'M1 7H15L8 14Z')
        add('#e0ffff', 'M5 7L8 3L11 7ZM1 7L4 3L5 7Z')
        add('#60ebf0', 'M5 7H11L8 14Z')
        add('#10889e', 'M11 7H15L8 14Z')
    } else {
        add('#98abb5', 'M1 4L8 1L15 4L8 7Z')
        add('#667e90', 'M1 4L8 7V15L1 12Z')
        add('#41546c', 'M15 4L8 7V15L15 12Z')
    }
    el.replaceChildren(icon)
    if (count > 1) {
        const badge = document.createElement('b')
        badge.textContent = count
        el.append(badge)
    }
    if (max > 0 && ratio < 1) {
        const bar = document.createElement('i')
        bar.style.setProperty('--value', ratio * 100 + '%')
        bar.style.setProperty('--bar', 'hsl(' + 120 * ratio + ' 90% 54%)')
        el.append(bar)
    }
}

function updateElement(el, node, fresh) {
    const {props, children} = node
    applyProps(el, props)
    if (el.localName === 'item') return item(el, props)
    updateChildren(el, children)
    if (/^(input|textarea|select)$/.test(el.localName)) {
        if (fresh && scalar(props.defaultValue)) {
            if (el.localName !== 'select') el.defaultValue = props.defaultValue
            el.value = props.defaultValue
        }
        if (fresh && scalar(props.defaultChecked)) el.defaultChecked = !!props.defaultChecked
        if (scalar(props.value) && el.value !== String(props.value)) el.value = props.value
        if (scalar(props.checked)) el.checked = !!props.checked
    }
}

// 复用同级同类型的节点，输入时不替换文本框、不丢失光标和焦点。
function updateChildren(parentNode, children) {
    const old = new Map()
    let position = 0
    for (const child of parentNode.childNodes) {
        old.set(keys.get(child) ?? position, child)
        position++
    }
    position = 0
    for (const node of children) {
        const text = typeof node === 'string'
        const tag = text ? null : node.type.toLowerCase()
        if (!text && !tags.has(tag)) throw new Error('预览暂不支持 <' + tag + '> 标签。')
        const key = node.key ?? position
        let el = old.get(key)
        const fresh = !el || (text ? el.nodeType !== 3 : el.localName !== tag)
        if (fresh) {
            el = text ? document.createTextNode(node) : document.createElement(tag)
            if (node.key != null) keys.set(el, node.key)
        } else old.delete(key)
        if (text) {
            if (el.data !== node) el.data = node
        } else {
            updateElement(el, node, fresh)
        }
        const before = parentNode.childNodes[position++]
        if (el !== before) parentNode.insertBefore(el, before || null)
    }
    for (const el of old.values()) el.remove()
}

document.addEventListener('submit', event => event.preventDefault(), true)
window.addEventListener('keydown', event => {
    if (event.key === 'Escape') notify('escape')
})
window.addEventListener('message', event => {
    if (parent === window || event.source !== parent || !event.data) return
    const msg = event.data
    try {
        if (msg.type === 'font') {
            const face = new FontFace(msg.name, msg.bytes)
            document.fonts.add(face)
            return
        }
        if (msg.type === 'clear') return clear()
        if (msg.type === 'style' && msg.revision === revision && render) {
            css.textContent = msg.css || ''
        } else if (msg.type === 'load') {
            clear()
            revision = msg.revision
            css.textContent = msg.data.css || ''
            render = createPreviewProgram(msg.data, changed, () => {
                clear()
                notify('close')
            })
            paint()
        }
    } catch (error) {
        displayError(error)
    }
})
notify('ready')
