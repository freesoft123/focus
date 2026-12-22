let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let mediaOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    mediaOptions[cmp.name] = cmp
})
export default {
    components: mediaOptions
}
