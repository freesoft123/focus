let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let customComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    customComponents[cmp.name] = cmp
})
export default {
    components: customComponents
}