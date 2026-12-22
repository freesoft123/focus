let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let mapComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    mapComponents[cmp.name] = cmp
})
export default {
    components: mapComponents
}