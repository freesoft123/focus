let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let dashboardOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    dashboardOptions[cmp.name] = cmp
})
export default {
    components: dashboardOptions
}
