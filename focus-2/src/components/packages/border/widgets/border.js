let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let borderComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    borderComponents[cmp.name] = cmp
})
export default {
    components: borderComponents
}