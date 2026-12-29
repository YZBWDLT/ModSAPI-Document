'use strict'

// 页面初次预览不加载 Python。只在用户选择打包时在独立 Worker 中运行编译器。
const FormUIBuild = (() => {
    const loader = document.currentScript
    const base = new URL('runtime/', loader.src)
    let pending

    function load() {
        if (!pending) {
            const runtime = globalThis.FormUIBundle = Object.create(null)
            pending = Promise.all(['worker', 'python', 'stdlib', 'library'].map(key =>
                new Promise((resolve, reject) => {
                    const script = document.createElement('script')
                    // 官网按文件内容标记版本。独立使用时仍可直接加载同级 runtime 目录。
                    const url = new URL(key + '.js', base)
                    if (loader.dataset[key]) url.searchParams.set('v', loader.dataset[key])
                    script.src = url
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
        if (result?.program?.version !== 1) throw new Error('请使用配套的 JSX 转换库重新解析源码。')
        const options = {...config, namespace: result.namespace, program: result.program}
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
