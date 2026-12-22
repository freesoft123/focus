let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let decorationComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    decorationComponents[cmp.name] = cmp
})
export default {
    components: decorationComponents
}