'use strict'

const byId = id => document.getElementById(id)
const editor = byId('editor')
const output = byId('output')
const files = {...sample}
let source = 'jsx'
let view = 'preview'
let result = null
let packaged = null
let timer
const preview = createPreview()

function updateLines() {
    const lines = editor.value.split('\n').length
    const numbers = byId('numbers')
    if (numbers.dataset.count !== String(lines)) {
        numbers.textContent = Array.from({length: lines}, (_, i) => i + 1).join('\n')
        numbers.dataset.count = lines
    }
    numbers.scrollTop = editor.scrollTop
    cursor()
}

function cursor() {
    const before = editor.value.slice(0, editor.selectionStart)
    byId('cursor').textContent = '行 ' + before.split('\n').length + '，列 ' +
        (before.length - before.lastIndexOf('\n'))
}

function selectSource(name) {
    source = name
    for (const button of document.querySelectorAll('[data-source]')) {
        button.setAttribute('aria-pressed', button.dataset.source === name)
    }
    editor.value = files[name]
    editor.scrollTop = editor.scrollLeft = 0
    byId('format').textContent = name === 'jsx' ? 'React JSX' : 'FormUI CSS'
    updateLines()
}

function highlight(text) {
    const fragment = document.createDocumentFragment()
    const pattern = /"(?:\\.|[^"\\])*"|\b(?:null|true|false|-?\d+(?:\.\d+)?)\b/g
    let start = 0
    for (const match of text.matchAll(pattern)) {
        const end = match.index + match[0].length
        const span = document.createElement('span')
        span.className = text[end] === ':' ? 'key' : match[0][0] === '"' ? 'string' : 'number'
        span.textContent = match[0]
        fragment.append(text.slice(start, match.index), span)
        start = end
    }
    fragment.append(text.slice(start))
    output.replaceChildren(fragment)
}

function uiPath() {
    return packaged ? packaged.report.uiDef : 'ui/formui_generated/react/' + result.namespace + '.json'
}

function renderOutput() {
    const show = view === 'preview'
    const active = show && !!result
    const pending = view === 'json' && !!result && !packaged
    byId('pending').hidden = !pending
    byId('copy').hidden = show || pending || !result
    byId('restart').hidden = !show
    byId('restart').disabled = !result
    byId('preview').hidden = !active
    output.hidden = active || pending
    if (pending) output.replaceChildren()
    if (!active) preview.collapse()
    if (!result || show || pending) return
    const name = result.namespace
    if (view === 'python') {
        const hud = byId('hud').checked ? 'True' : 'False'
        output.textContent = [
            '# 按 ZIP 内接入说明合入 behavior 和 resource',
            '# 在 ui/_ui_defs.json 的 ui_defs 数组中加入',
            '# "' + uiPath() + '"',
            '',
            'from .FormUI import react as React',
            '',
            '# 在客户端 UiInitFinished 之后注册',
            "React.registerUI('" + name + "')",
            '',
            '# 在需要时打开',
            "root = React.showUI('" + name + "', isHud=" + hud + ")",
            '',
            '# 在关闭事件中调用',
            "# React.closeUI('" + name + "')"
        ].join('\n')
    } else {
        highlight(JSON.stringify(packaged.jsonUI, null, 2))
    }
    byId('copy').textContent = '复制'
}

function selectView(name) {
    view = name
    for (const button of document.querySelectorAll('[data-view]')) {
        button.setAttribute('aria-pressed', button.dataset.view === name)
    }
    output.scrollTop = output.scrollLeft = 0
    renderOutput()
}

function showError(error) {
    packaged = null
    result = null
    output.closest('.pane').classList.add('error')
    preview.clear()
    renderOutput()
    output.textContent = error.message
    byId('status').textContent = '转换失败'
    byId('size').textContent = ''
    byId('location').textContent = ''
    byId('packOpen').disabled = byId('copy').disabled = true
}

function convert() {
    packaged = null
    output.replaceChildren()
    clearTimeout(timer)
    try {
        const namespace = byId('namespace').value.trim()
        result = FormUIReact.compile(files.jsx, {namespace, css: files.css})
        if (!result?.program?.entry || !result.program.components?.[result.program.entry]) {
            throw new Error('JSX 解析库与编辑器版本不一致，请保留源码后刷新页面。')
        }
        byId('location').textContent = 'resource/' + uiPath()
        byId('size').textContent = '未预编译'
        byId('status').textContent = '已解析 · ' + result.entry + ' · ' + result.components.length + ' 个组件'
        byId('copy').disabled = byId('packOpen').disabled = false
        output.closest('.pane').classList.remove('error')
        preview.load(result.program)
        renderOutput()
    } catch (error) {
        showError(error)
    }
}

function changed() {
    packaged = null
    byId('status').textContent = '正在解析…'
    byId('size').textContent = ''
    byId('location').textContent = ''
    if (view !== 'preview') output.replaceChildren()
    if (view === 'json') renderOutput()
    files[source] = editor.value
    updateLines()
    clearTimeout(timer)
    byId('packOpen').disabled = byId('copy').disabled = true
    timer = setTimeout(convert, 180)
}

for (const button of document.querySelectorAll('[data-source]')) {
    button.onclick = () => selectSource(button.dataset.source)
}
for (const button of document.querySelectorAll('[data-view]')) {
    button.onclick = () => selectView(button.dataset.view)
}
editor.oninput = changed
editor.onscroll = () => { byId('numbers').scrollTop = editor.scrollTop }
editor.onkeyup = editor.onclick = editor.onselect = cursor
editor.onkeydown = event => {
    if (event.key === 'Tab' && !event.shiftKey) {
        event.preventDefault()
        editor.setRangeText('    ', editor.selectionStart, editor.selectionEnd, 'end')
        changed()
    }
}
byId('namespace').oninput = changed
byId('compileHere').onclick = () => byId('packOpen').click()
byId('viewport').addEventListener('change', () => {
    if (packaged) convert()
})
byId('guide').onclick = () => {
    selectView('python')
    output.scrollIntoView({block: 'nearest'})
}
byId('hud').onchange = () => {
    if (packaged) convert()
    selectView('python')
}
byId('restart').onclick = () => preview.reset()
byId('reset').onclick = () => {
    if ((files.jsx !== sample.jsx || files.css !== sample.css) &&
        !confirm('恢复示例会替换当前 JSX 和 CSS，确定继续吗？')) return
    Object.assign(files, sample)
    byId('namespace').value = 'fui_profile'
    byId('hud').checked = false
    selectSource('jsx')
    selectView('preview')
    preview.clear()
    convert()
}
byId('open').onclick = () => byId('file').click()
byId('file').onchange = async event => {
    const file = event.target.files[0]
    if (!file) return
    event.target.value = ''
    const name = /\.css$/i.test(file.name) ? 'css' : 'jsx'
    if (files[name] !== sample[name] && !confirm('替换当前 ' + name.toUpperCase() + ' 内容吗？')) return
    try {
        files[name] = await file.text()
        selectSource(name)
        convert()
    } catch (error) {
        showError(error)
    }
}
byId('copy').onclick = async () => {
    if (!result) return
    try {
        await navigator.clipboard.writeText(output.textContent)
        byId('copy').textContent = '已复制'
    } catch {
        const range = document.createRange()
        range.selectNodeContents(output)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        byId('copy').textContent = '按 Ctrl+C 复制'
    }
}
selectSource('jsx')
convert()
