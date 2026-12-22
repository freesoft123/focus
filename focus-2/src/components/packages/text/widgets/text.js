let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let textComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    textComponents[cmp.name] = cmp
})
export default {
    components: textComponents
}