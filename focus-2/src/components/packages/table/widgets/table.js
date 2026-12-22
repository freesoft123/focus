let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let tableComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    tableComponents[cmp.name] = cmp
})
export default {
    components: tableComponents
}