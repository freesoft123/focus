import { loadFont, uuid } from '@/assets/js/utils/utils';
export default (() => {
    return {
        props: {
            fontFamily: {
                type: String,
                default: ''
            },
            width: {
                type: [Number, String],
                default: 600
            },
            height: {
                type: [Number, String],
                default: 300
            },
            theme: {
                type: String,
                default: null
            },
            id: {
                type: String,
                default: uuid()
            },
            data: {
                type: [Object, String, Array]
            },
            component: {
                type: Object,
                default: () => {
                    return {};
                }
            },
            option: {
                type: Object,
                default: () => {
                    return {};
                }
            }
        },
        data () {
            return {
                borderTitle: '',
                borderTitleWidth: 250,
                borderColor: [],
                borderBackgroundColor: '',
                borderReverse: false
            };
        },
        watch: {
            width () {
                this.$nextTick(() => {
                    this.updateSize();
                })
            },
            height () {
                this.$nextTick(() => {
                    this.updateSize();
                })
            },
            option: {
                handler () {
                    this.$nextTick(() => {
                        this.updateOption();
                    })
                },
                deep: true
            }
        },
        computed: {
            name () {
                const { name } = this.$options;
                const result = name;
                return result;
            },
            minWidth () {
                const val = this.option.minWidth;
                if (val > this.width) return val;

            },
            animateStyle () {
                return `animate__animated animate__${this.component.animated || ''}`;
            },
            chartStyle () {
                const obj = {
                    width: (this.minWidth || this.width) + 'px',
                    height: this.height + 'px',
                    fontFamily: loadFont(this.component.fontFamily),
                    opacity: this.component.opacity || 1,
                    transform: `scale(${this.component.scale || 1}) perspective(${this.component.perspective || 500}px) rotateX(${this.component.rotateX || 0}deg) rotateY(${this.component.rotateY || 0}deg) rotateZ(${this.component.rotateZ || 0}deg)`
                };
                return obj;
            },
            sizeStyle () {
                return Object.assign({
                    width: this.width + 'px',
                    height: this.height + 'px',
                }, (() => {
                    if (this.minWidth) {
                        return {
                            overflowX: 'auto',
                            overflowY: 'hidden'
                        };
                    }
                    return {};
                })());
            },
        },
        mounted () {
            this.init();
        },
        methods: {
            init () {
                this.updateOption();
            }
        }
    };
})();