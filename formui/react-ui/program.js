'use strict'

// 预览和游戏读取同一份 FUIR1 数据。只解释转换器输出的指令。
function createPreviewProgram(data, change, close) {
    const own = (value, name) => Object.prototype.hasOwnProperty.call(value, name)
    const reserved = new Set(['__proto__', 'prototype', 'constructor'])
    const handlers = new WeakMap()
    const elements = new WeakSet()
    let previous = new Map()
    let steps, remaining
    let closed = false

    if (data.version !== 1 || !data.components || !own(data.components, data.entry)) {
        throw new Error('预览缺少入口组件，或组件数据版本不匹配。')
    }

    function resetBudget() {
        steps = 32768
        remaining = 262144
    }

    function spend() {
        if (--steps < 0) throw new Error('界面指令过多，请拆分组件。')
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
            case 'list': return a.map(get)
            case 'dict': return fields(a, scope, depth)
            case 'text': return a.map(part => text(get(part))).join('')
            case 'cond': return get(a) ? get(b) : get(c)
            case 'unary': {
                const value = get(b)
                if (a === '!') return !value
                if (a === '+' || a === '-') {
                    const n = number(value === null || typeof value === 'string' ? Number(value) : value)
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
                    invoke(handler, event, context, 0)
                    if (!closed && context.changed) change()
                }
                handlers.set(handler, {scope, name: a, actions: b})
                return handler
            }
            case 'node': {
                const props = fields(b, scope, depth)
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
    function invoke(handler, arg, context, depth) {
        const fn = handlers.get(handler)
        if (!fn) throw new Error('只能调用组件中声明的回调。')
        const scope = childScope(fn.scope)
        if (fn.name) scope.values[fn.name] = arg
        run(fn.actions, scope, context, depth + 1)
    }

    function run(actions, scope, context, depth) {
        if (depth > 48) throw new Error('事件回调嵌套过深。')
        for (const [kind, a, b, c] of actions) {
            if (closed) return
            spend()
            switch (kind) {
                case 'if':
                    run(read(a, scope) ? b : c, scope, context, depth + 1)
                    break
                case 'call':
                    invoke(read(a, scope), read(b, scope), context, depth)
                    break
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
                case 'update': {
                    const state = scope.setters.get(a)
                    if (!state) throw new Error('未声明的状态更新函数。')
                    let value
                    if (kind === 'update') {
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
            if (kind === 'let') {
                values[name] = read(setter, scope)
            } else if (kind === 'state') {
                if (!states.has(name)) states.set(name, {value: read(initial, scope)})
                const state = states.get(name)
                values[name] = state.value
                scope.setters.set(setter, state)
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
