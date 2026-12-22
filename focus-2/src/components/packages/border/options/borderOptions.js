let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let borderOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    borderOptions[cmp.name] = cmp
})
export default {
    components: borderOptions
}
