'use strict'

// 页面初次预览不加载 Python。只在用户选择打包时在独立 Worker 中运行编译器。
const FormUIBuild = (() => {
    const base = new URL('runtime/', document.currentScript.src)
    let pending

    function load() {
        if (!pending) {
            const runtime = globalThis.FormUIBundle = Object.create(null)
            pending = Promise.all(['worker', 'python', 'stdlib', 'library'].map(key =>
                new Promise((resolve, reject) => {
                    const script = document.createElement('script')
                    script.src = new URL(key + '.js', base)
                    function done() {
                        script.remove()
                        if (runtime[key]) resolve()
                        else reject(new Error('编译组件加载失败，请检查网络或保留完整的 runtime 目录。'))
                    }
                    script.onload = script.onerror = done
                    document.head.append(script)
                })
            )).then(() => runtime).catch(error => {
                pending = null
                throw error
            })
        }
        return pending
    }

    async function build(result, settings = {}, progress = () => {}, signal) {
        const {files = [], ...config} = settings
        const marker = result.jsonUI.content.controls[0].react_data.text
        if (!marker.startsWith('FUIR1|')) throw new Error('需要 JSX 转换器的组件数据。')
        const options = {...config, namespace: result.namespace, program: JSON.parse(marker.slice(6))}
        signal?.throwIfAborted()
        progress('检查本地图片和样式表…')
        const assets = await prepareAssets(files, 4, signal)
        signal?.throwIfAborted()
        progress('加载离线编译器和字体…')
        const runtime = await load()
        signal?.throwIfAborted()
        const url = URL.createObjectURL(new Blob([runtime.worker], {type: 'application/javascript'}))
        let worker, timer, cancel
        try {
            worker = new Worker(url)
            return await new Promise((resolve, reject) => {
                cancel = () => reject(new DOMException('已取消编译', 'AbortError'))
                signal?.addEventListener('abort', cancel, {once: true})
                timer = setTimeout(() => reject(new Error('编译超时，请减少采样或拆分组件。')), 120000)
                worker.onerror = event => reject(new Error(event.message || '浏览器无法启动编译器。'))
                worker.onmessage = ({data}) => {
                    if (data.status) progress(data.status)
                    else if (data.error) {
                        console.warn(data.detail)
                        reject(new Error(data.error))
                    } else {
                        resolve({report: data.report, jsonUI: JSON.parse(data.ui),
                            fileName: result.namespace + '.zip',
                            zip: new Blob([data.zip], {type: 'application/zip'})})
                    }
                }
                const {library, python, stdlib} = runtime
                worker.postMessage({runtime: {library, python, stdlib}, options, assets},
                    Object.values(assets).map(bytes => bytes.buffer))
            })
        } finally {
            clearTimeout(timer)
            if (cancel) signal?.removeEventListener('abort', cancel)
            worker?.terminate()
            URL.revokeObjectURL(url)
        }
    }
    return {build}
})()
