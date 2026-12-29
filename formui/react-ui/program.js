'use strict'

// 预览和游戏读取同一份 FUIR1 数据。只解释转换器输出的指令。
function createPreviewProgram(data, change, close) {
    const own = (value, name) => Object.prototype.hasOwnProperty.call(value, name)
    const reserved = new Set(['__proto__', 'prototype', 'constructor'])
    const handlers = new WeakMap()
    const elements = new WeakSet()
    const refs = new WeakSet()
    let previous = new Map()
    let steps, remaining, calls
    let closed = false

    if (data.version !== 1 || !data.components || !own(data.components, data.entry)) {
        throw new Error('预览缺少入口组件，或组件数据版本不匹配。')
    }

    function resetBudget() {
        steps = 32768
        remaining = 262144
        calls = 0
    }

    function spend(amount = 1) {
        steps -= amount
        if (steps < 0) throw new Error('界面指令过多，请拆分组件。')
    }

    function text(value) {
        if (value !== null && !['string', 'number', 'boolean'].includes(typeof value)) {
            throw new Error('只能将简单值拼接到文本中。')
        }
        const result = String(value)
        remaining -= result.length
        if (remaining < 0) throw new Error('界面文本过长。')
        return result
    }

    function number(value) {
        if (typeof value === 'boolean') return Number(value)
        if (!Number.isFinite(value) || Math.abs(value) > 1e100) throw new Error('界面数值无效或超出范围。')
        return value
    }

    function field(value, key) {
        if (Array.isArray(value) || typeof value === 'string') {
            if (key === 'length') return value.length
            return Number.isInteger(key) && key >= 0 && key < value.length ? value[key] : null
        }
        if (!value || typeof value !== 'object' || elements.has(value) || typeof key !== 'string' ||
            reserved.has(key) || !own(value, key)) return null
        const part = value[key]
        return typeof part === 'function' && !handlers.has(part) ? null : part
    }

    function binary(op, left, right) {
        if (['===', '!==', '==', '!='].includes(op)) {
            let same = left === right
            if (op.length === 2 && [left, right].every(v => typeof v === 'boolean' || typeof v === 'number')) {
                same = Number(left) === Number(right)
            }
            return op[0] === '!' ? !same : same
        }
        if (op === '+' && (typeof left === 'string' || typeof right === 'string')) {
            return text(left) + text(right)
        }
        if (!['<', '>', '<=', '>='].includes(op) || typeof left !== 'string' || typeof right !== 'string') {
            left = number(left)
            right = number(right)
        }
        if ((op === '/' || op === '%') && !right) throw new Error('除数不能为零。')
        switch (op) {
            case '+': return number(left + right)
            case '-': return number(left - right)
            case '*': return number(left * right)
            case '/': return number(left / right)
            case '%': return left % right
            case '<': return left < right
            case '>': return left > right
            case '<=': return left <= right
            case '>=': return left >= right
            default: throw new Error('不支持的运算符。')
        }
    }

    function childScope(parent) {
        return {parent, values: Object.create(null), setters: parent.setters}
    }

    function array(value) {
        if (!Array.isArray(value) || value.length > 2048) throw new Error('需要不超过 2048 项的数组。')
        return value
    }

    function numeric(value) {
        return number(value === null || typeof value === 'string' ? Number(value) : value)
    }

    function builtin(name, args) {
        if (args.length === 1) {
            const value = args[0]
            switch (name) {
                case 'String': return text(value)
                case 'Number': return numeric(value)
                case 'Boolean': return Boolean(value)
                case 'Array.isArray': return Array.isArray(value)
                case 'Math.abs': return Math.abs(numeric(value))
                case 'Math.floor': return Math.floor(numeric(value))
                case 'Math.ceil': return Math.ceil(numeric(value))
                case 'Math.round': return Math.round(numeric(value))
            }
        }
        if (args.length && args.length <= 128) {
            if (name === 'Math.max') return Math.max(...args.map(numeric))
            if (name === 'Math.min') return Math.min(...args.map(numeric))
        }
        throw new Error('不支持的内置函数或参数数量。')
    }

    function method(name, value, args) {
        const string = typeof value === 'string'
        if (string && !args.length) {
            if (name === 'trim') return text(value.trim())
            if (name === 'toLowerCase') return text(value.toLowerCase())
            if (name === 'toUpperCase') return text(value.toUpperCase())
        }
        if (string && args.length === 1) {
            if (name === 'startsWith') return value.startsWith(text(args[0]))
            if (name === 'endsWith') return value.endsWith(text(args[0]))
        }
        if (Array.isArray(value)) {
            spend(array(value).length)
            if (name === 'join' && args.length <= 1) {
                const separator = args.length ? text(args[0]) : ','
                remaining -= Math.max(0, value.length - 1) * separator.length
                if (remaining < 0) throw new Error('界面文本过长。')
                return value.map(item => item == null ? '' : text(item)).join(separator)
            }
        }
        if (string || Array.isArray(value)) {
            if (name === 'slice' && args.length <= 2) {
                const result = value.slice(...args.map(numeric))
                return string ? text(result) : result
            }
            if ((name === 'includes' || name === 'indexOf') && args.length && args.length <= 2) {
                const index = value.indexOf(string ? text(args[0]) : args[0], args.length === 2 ? numeric(args[1]) : 0)
                return name === 'includes' ? index !== -1 : index
            }
        }
        if (name === 'toFixed' && args.length <= 1) {
            const digits = args.length ? Math.trunc(numeric(args[0])) : 0
            if (digits >= 0 && digits <= 100) return text(number(value).toFixed(digits))
        }
        throw new Error('不支持此类型的方法或参数数量。')
    }

    function fields(source, scope, depth) {
        const result = Object.create(null)
        for (const [name, value] of Object.entries(source)) {
            if (!reserved.has(name)) result[name] = read(value, scope, depth + 1)
        }
        return result
    }

    function read(item, scope, depth = 0) {
        spend()
        if (depth > 128) throw new Error('表达式嵌套过深。')
        if (item === null || typeof item === 'string' || typeof item === 'boolean') return item
        if (typeof item === 'number') return number(item)
        if (!Array.isArray(item)) throw new Error('无法识别的表达式。')
        const [kind, a, b, c] = item
        const get = value => read(value, scope, depth + 1)
        switch (kind) {
            case 'read':
                for (let frame = scope; frame; frame = frame.parent) {
                    if (own(frame.values, a)) return frame.values[a]
                }
                throw new Error('未声明的变量 ' + a)
            case 'at': return field(get(a), get(b))
            case 'list': return array(a).map(get)
            case 'dict': return fields(a, scope, depth)
            case 'concat': {
                const list = []
                for (const [spread, input] of a) {
                    const value = get(input)
                    for (const part of spread ? array(value) : [value]) {
                        spend()
                        list.push(part)
                        array(list)
                    }
                }
                return list
            }
            case 'merge': {
                const result = Object.create(null)
                for (const [key, input] of a) {
                    const value = get(input)
                    if (key !== null) {
                        const name = get(key)
                        if (typeof name !== 'string' || reserved.has(name)) throw new Error('无效的属性名。')
                        result[name] = value
                    } else if (value != null && !['boolean', 'number'].includes(typeof value)) {
                        if (typeof value !== 'object' || Array.isArray(value) || elements.has(value)) {
                            throw new Error('展开属性需要普通对象。')
                        }
                        for (const name in value) {
                            spend()
                            if (own(value, name) && !reserved.has(name)) result[name] = field(value, name)
                        }
                    }
                }
                return result
            }
            case 'text': return a.map(part => text(get(part))).join('')
            case 'cond': return get(a) ? get(b) : get(c)
            case 'unary': {
                const value = get(b)
                if (a === '!') return !value
                if (a === '+' || a === '-') {
                    const n = numeric(value)
                    return a === '-' ? -n : n
                }
                throw new Error('无效的一元运算符。')
            }
            case 'op': {
                const left = get(b)
                if (a === '&&') return left && get(c)
                if (a === '||') return left || get(c)
                if (a === '??') return left ?? get(c)
                return binary(a, left, get(c))
            }
            case 'builtin': return builtin(a, b.map(get))
            case 'method': return method(a, get(b), c.map(get))
            case 'each': {
                const list = array(get(b))
                const callback = get(c)
                if (!['map', 'filter', 'find', 'findIndex', 'some', 'every'].includes(a)) {
                    throw new Error('不支持的数组操作。')
                }
                const result = Array.prototype[a].call(list, (value, index) => invoke(callback, [value, index, list], null, 0))
                return result === undefined ? null : result
            }
            case 'reduce': {
                const list = array(get(a))
                const callback = get(b)
                if (!c.length && !list.length) throw new Error('空数组的 reduce 需要初始值。')
                let result = c.length ? get(c[0]) : list[0]
                for (let i = c.length ? 0 : 1; i < list.length; ++i) {
                    result = invoke(callback, [result, list[i], i, list], null, 0)
                }
                return result
            }
            case 'invoke': return invoke(get(a), b.map(get), null, 0)
            case 'setter': return get(['handler', 'value', [['set', a, ['read', 'value']]]])
            case 'map': {
                const list = get(a)
                if (!Array.isArray(list) || list.length > 2048) throw new Error('map 需要不超过 2048 项的数组。')
                return list.map((value, i) => {
                    const child = childScope(scope)
                    child.values[b] = value
                    child.values[c] = i
                    return read(item[4], child, depth + 1)
                })
            }
            case 'handler': {
                const handler = event => {
                    if (closed) return
                    resetBudget()
                    const context = {event, changed: false}
                    invoke(handler, [event], context, 0)
                    if (!closed && context.changed) change()
                }
                handlers.set(handler, {scope, name: a, actions: b})
                return handler
            }
            case 'node': {
                const props = Array.isArray(b) ? get(b) : fields(b, scope, depth)
                if (!props || typeof props !== 'object' || Array.isArray(props) || elements.has(props) ||
                    own(props, 'ref') || own(props, 'dangerouslySetInnerHTML')) throw new Error('不支持此元素属性。')
                if (Array.isArray(b)) {
                    for (const name in props) if (name.startsWith('_')) delete props[name]
                }
                let children = c.map(get)
                if (!children.length && own(props, 'children')) {
                    children = Array.isArray(props.children) ? props.children : [props.children]
                }
                const element = {type: a, props, children, key: props.key}
                delete props.key
                delete props.children
                elements.add(element)
                return element
            }
            default: throw new Error('预览暂不支持此表达式。')
        }
    }

    // 只有本次预览生成的回调能被调用。子组件转发参数时仍操作同一个事件。
    function invoke(handler, args, context, depth) {
        spend()
        const fn = handlers.get(handler)
        if (!fn) throw new Error('只能调用组件中声明的回调。')
        const scope = childScope(fn.scope)
        if (Array.isArray(fn.name)) {
            for (const [name, index, key] of fn.name) {
                spend()
                const arg = field(args, index)
                scope.values[name] = key === null ? arg : field(arg, key)
            }
        } else if (fn.name) scope.values[fn.name] = args.length ? args[0] : null
        if (calls >= 48) throw new Error('事件回调嵌套过深。')
        ++calls
        try {
            const result = run(fn.actions, scope, context, depth + 1)
            return result ? result.value : null
        } finally {
            --calls
        }
    }

    function run(actions, scope, context, depth) {
        if (depth > 48) throw new Error('事件回调嵌套过深。')
        for (const [kind, a, b, c] of actions) {
            if (closed) return
            spend()
            if (!context && !['let', 'return', 'if', 'call', 'callArgs', 'returnCall'].includes(kind)) {
                throw new Error('计算表达式的回调不能修改状态或执行事件。')
            }
            switch (kind) {
                case 'let':
                    scope.values[a] = read(b, scope)
                    break
                case 'return': return {value: read(a, scope)}
                case 'writeRef': {
                    const ref = read(['read', a], scope)
                    if (!refs.has(ref)) throw new Error('只能修改 useRef 的 current。')
                    ref.current = read(b, scope)
                    break
                }
                case 'if': {
                    const result = run(read(a, scope) ? b : c, childScope(scope), context, depth + 1)
                    if (result) return result
                    break
                }
                case 'call':
                case 'callArgs':
                case 'returnCall': {
                    const args = kind === 'call' ? [read(b, scope)] : b.map(item => read(item, scope))
                    const value = invoke(read(a, scope), args, context, depth)
                    if (kind === 'returnCall') return {value}
                    break
                }
                case 'close':
                    closed = true
                    close()
                    return
                case 'preventDefault':
                    context.event.preventDefault()
                    break
                case 'stopPropagation':
                    context.event.stopPropagation()
                    break
                case 'set':
                case 'updater':
                case 'update': {
                    const state = scope.setters.get(a)
                    if (!state) throw new Error('未声明的状态更新函数。')
                    let value
                    if (kind === 'updater') {
                        value = invoke(read(b, scope), [state.value], null, depth)
                    } else if (kind === 'update') {
                        const child = childScope(scope)
                        child.values[b] = state.value
                        value = read(c, child)
                    } else {
                        value = read(b, scope)
                    }
                    if (typeof value === 'function') throw new Error('状态值不能是事件函数。')
                    if (!Object.is(state.value, value)) {
                        state.value = value
                        context.changed = true
                    }
                    break
                }
                default: throw new Error('预览暂不支持此事件操作。')
            }
        }
    }

    function component(definition, props, states) {
        const values = Object.create(null)
        const scope = {values, setters: new Map()}
        if (definition.param) values[definition.param] = props
        for (const [name, [key, fallback]] of Object.entries(definition.props)) {
            spend()
            values[name] = own(props, key) ? props[key] : read(fallback, scope)
        }
        for (const [kind, name, setter, initial] of definition.init) {
            spend()
            if (kind === 'early') {
                if (read(name, scope)) return read(setter, scope)
            } else if (kind === 'let') {
                values[name] = read(setter, scope)
            } else if (kind === 'state') {
                if (!states.has(name)) states.set(name, {value: read(initial, scope)})
                const state = states.get(name)
                values[name] = state.value
                scope.setters.set(setter, state)
            } else if (kind === 'ref') {
                if (!states.has(name)) {
                    const ref = {current: read(setter, scope)}
                    refs.add(ref)
                    states.set(name, ref)
                }
                values[name] = states.get(name)
            } else if (kind === 'memo' || kind === 'callback') {
                const deps = read(initial, scope)
                const cache = states.get(name)
                if (deps !== null) spend(array(deps).length)
                if (!cache || !deps || !cache.deps || deps.length !== cache.deps.length ||
                    deps.some((item, index) => !Object.is(item, cache.deps[index]))) {
                    const callback = read(setter, scope)
                    if (!handlers.has(callback)) throw new Error('需要组件中声明的回调。')
                    const value = kind === 'memo' ? invoke(callback, [], null, 0) : callback
                    states.set(name, {value, deps})
                }
                values[name] = states.get(name).value
            } else if (kind === 'effect') {
                throw new Error('网页预览暂不执行 useEffect，请在游戏内验证副作用。')
            } else {
                throw new Error('预览暂不支持此组件初始化指令。')
            }
        }
        return read(definition.body, scope)
    }

    // 常量节点、内联样式可能在列表里重复使用，按展开后的大小核算。
    function countProps(props, inline = false) {
        for (const name in props) {
            if (!own(props, name)) continue
            spend()
            text(name)
            const value = props[name]
            if (typeof value === 'string') text(value)
            if (!inline && name === 'style' && value && typeof value === 'object') countProps(value, true)
        }
    }

    // 同级按 key 或展开后的位置复用 Hook，移除的分支不保留旧状态。
    function expand(items, old, next, depth, output, prefix = '') {
        let index = 0
        function append(value, level) {
            spend()
            if (level > 128) throw new Error('组件或子节点数组嵌套过深。')
            if (value == null || typeof value === 'boolean') return
            if (Array.isArray(value)) {
                for (const part of value) append(part, level + 1)
                return
            }
            const position = index++
            if (typeof value === 'string' || typeof value === 'number') {
                output.push(text(value))
                return
            }
            if (!elements.has(value)) throw new Error('子节点应为 JSX 元素、文本或数字。')
            const {type, props, children, key} = value
            countProps(props)
            if (key != null && !['string', 'number', 'boolean'].includes(typeof key)) {
                throw new Error('元素的 key 必须是简单值。')
            }
            const id = key == null ? '#' + position : '$' + text(key)
            if (next.has(id)) throw new Error('同级元素的 key 不能重复。')
            const prior = old && old.get(id)
            const match = prior && prior.type === type ? prior : null
            const slot = {type, children: new Map()}
            next.set(id, slot)
            if (!type || own(data.components, type)) {
                let content = children
                if (type) {
                    slot.states = match ? match.states : new Map()
                    content = [component(data.components[type], {...props, children}, slot.states)]
                }
                const path = (prefix || key != null) ? prefix + id.length + ':' + id : ''
                expand(content, match?.children, slot.children, level + 1, output, path)
            } else {
                const node = {type, props, children: []}
                if (prefix) node.key = text(prefix + id)
                else if (key != null) node.key = String(key)
                expand(children, match?.children, slot.children, level + 1, node.children)
                output.push(node)
            }
        }
        for (const item of items) append(item, depth)
    }

    return function render() {
        if (closed) return []
        resetBudget()
        const root = {type: data.entry, props: {}, children: []}
        elements.add(root)
        const next = new Map()
        const output = []
        expand([root], previous, next, 0, output)
        previous = next
        return output
    }
}
