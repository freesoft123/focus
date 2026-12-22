let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let customOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    customOptions[cmp.name] = cmp
})
export default {
    components: customOptions
}
