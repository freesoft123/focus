let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let echartOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    echartOptions[cmp.name] = cmp
})
export default {
    components: echartOptions
}
