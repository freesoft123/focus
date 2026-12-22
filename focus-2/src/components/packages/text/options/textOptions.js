let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let textOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    textOptions[cmp.name] = cmp
})
export default {
    components: textOptions
}
