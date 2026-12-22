let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let echartComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    echartComponents[cmp.name] = cmp
})
export default {
    components: echartComponents
}