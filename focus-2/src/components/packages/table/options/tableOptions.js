let requireComponent = require.context('../options', true, /\w+.(vue)$/)
let tableOptions = {}
requireComponent.keys().forEach(fileName => {
    const cmp = requireComponent(fileName).default
    tableOptions[cmp.name] = cmp
})
export default {
    components: tableOptions
}
