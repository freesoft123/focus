let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let screenOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    screenOptions[cmp.name] = cmp
})
export default {
    components: screenOptions
}