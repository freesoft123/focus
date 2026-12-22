let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let decorationOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    decorationOptions[cmp.name] = cmp
})
export default {
    components: decorationOptions
}
