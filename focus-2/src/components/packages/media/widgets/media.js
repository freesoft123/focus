let requireComponent = require.context('../widgets', true, /\w+.(vue)$/)
let mediaComponents = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    mediaComponents[cmp.name] = cmp
})
export default {
    components: mediaComponents
}