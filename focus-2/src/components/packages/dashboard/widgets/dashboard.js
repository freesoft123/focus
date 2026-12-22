let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let dashboardComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    dashboardComponents[cmp.name] = cmp
})
export default {
    components: dashboardComponents
}