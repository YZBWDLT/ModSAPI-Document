'use strict'

function setupPackage() {
    const panel = byId('pack')
    const settings = byId('settings')
    const state = byId('packState')
    const start = byId('start')
    let assets = [], controller, size

    function message(text, error = false) {
        state.classList.toggle('failed', error)
        state.textContent = text
    }

    function ready() {
        const built = !!packaged
        settings.hidden = start.hidden = built
        for (const id of ['summary', 'download', 'inspect', 'back']) byId(id).hidden = !built
        if (!built) {
            message('首次编译按需加载约 28 MiB。源码和素材只在本机处理。')
            return
        }
        const {controls, resources, verification, font, warnings, diagnostics} = packaged.report
        const types = {run: '纸娃娃', button: '按钮', image: '图片', input: '输入框', item: '物品',
            clip: '裁剪', panel: '面板', scroll: '滚动'}
        byId('verified').textContent = '已预置 ' + controls.total + ' 个控件 · 离线校验通过'
        byId('parts').replaceChildren(...Object.entries(controls.byType).map(([name, count]) => {
            const part = document.createElement('span')
            part.textContent = (types[name] || name) + ' × ' + count
            return part
        }))
        const mode = {full: '完整字库', subset: '裁剪字库', none: '无高清字库'}[font.mode]
        byId('fontsUsed').textContent = verification.snapshots + ' 次快照 · ' + resources.textures +
            ' 张素材贴图 · ' + mode + (font.reason ? '（' + font.reason + '）' : '')
        byId('warnings').textContent = [...(warnings || []), ...(diagnostics || [])]
            .map(item => item.message || String(item)).join('\n')
        const size = (packaged.zip.size / 1048576).toFixed(2) + ' MiB'
        message(packaged.fileName + ' · ' + size)
        byId('status').textContent = '已预编译 · ' + controls.total + ' 个控件'
        byId('size').textContent = 'ZIP · ' + size
        byId('location').textContent = 'resource/' + packaged.report.uiDef
        renderOutput()
    }

    function setAssets(files) {
        assets = Array.from(files).filter(file => /\.(css|png|svg|jpe?g|bmp|webp)$/i.test(file.name)
            && !/(^|\/)(node_modules|\.git)\//.test(file.webkitRelativePath))
        byId('clearAssets').hidden = !assets.length
        byId('assetInfo').textContent = assets.length ? assets.length + ' 个文件 · ' +
            assets.slice(0, 3).map(file => file.webkitRelativePath || file.name).join('、') +
            (assets.length > 3 ? '…' : '') : '使用相对路径时，选择包含图片和 CSS 的项目根目录。'
    }

    function unlock() {
        settings.disabled = false
        state.classList.remove('working')
        start.textContent = '开始编译'
        controller = null
    }

    function stop() {
        controller?.abort()
        unlock()
        panel.close()
    }

    setAssets([])
    for (const [id, button] of [['assets', 'addAssets'], ['folder', 'addFolder']]) {
        const input = byId(id)
        byId(button).onclick = () => input.click()
        input.onchange = () => {
            setAssets(input.files)
            input.value = ''
        }
    }
    byId('clearAssets').onclick = () => setAssets([])
    byId('dismiss').onclick = panel.oncancel = stop
    byId('packOpen').onclick = () => {
        if (!result) return
        const frame = byId('frame')
        const view = byId('viewport').value
        size = view === 'auto' ? [Number(frame.width) || 432, Number(frame.height) || 243] :
            view.split('x').map(Number)
        if (packaged && packaged.size.join() !== size.join()) convert()
        byId('packName').textContent = result.namespace
        byId('packSize').textContent = size.join(' × ') + (byId('hud').checked ? ' · HUD' : ' · 独立界面')
        ready()
        panel.showModal()
    }
    byId('back').onclick = () => {
        convert()
        ready()
    }
    byId('inspect').onclick = () => {
        panel.close()
        selectView('json')
        byId('output').focus()
    }
    byId('download').onclick = () => {
        const link = document.createElement('a')
        link.href = URL.createObjectURL(packaged.zip)
        link.download = packaged.fileName
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    }

    start.onclick = async () => {
        if (controller) {
            stop()
            return
        }
        controller = new AbortController()
        const signal = controller.signal
        const current = result
        settings.disabled = true
        start.textContent = '取消编译'
        state.classList.add('working')
        try {
            const click = byId('clicks').value.split('\n').map(value => value.trim()).filter(Boolean)
            const at = byId('times').value.split(/[\s,，]+/).filter(Boolean).map(Number)
            if (at.some(t => !Number.isFinite(t) || t < 0)) throw new Error('动画采样时间需要非负秒数。')
            const output = await FormUIBuild.build(current, {
                size, click, at, files: assets, isHud: byId('hud').checked,
                fontMode: byId('fontMode').value, fontChars: byId('fontChars').value
            }, text => { if (!signal.aborted) message(text) }, signal)
            if (signal.aborted || current !== result) return
            packaged = {...output, size}
            ready()
            byId('download').focus()
        } catch (error) {
            if (!signal.aborted) message(error.message, true)
        } finally {
            if (controller?.signal === signal) unlock()
        }
    }
}
setupPackage()
