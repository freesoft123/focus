let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let mapOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    mapOptions[cmp.name] = cmp
})
export default {
    components: mapOptions
}
