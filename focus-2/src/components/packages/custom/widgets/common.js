import { loadFont, uuid } from '@/assets/js/utils/utils';
import { markRaw } from 'vue';
import * as Vue from 'vue';
import { defineAsyncComponent } from 'vue'
import { loadModule } from 'vue3-sfc-loader/dist/vue3-sfc-loader.js';
import config from './config';
export default (() => {
    return {
        props: {
            // 组件url
            url: {
                type: String,
                default: "",
            },
            width: {
                type: [Number, String],
                default: 300
            },
            height: {
                type: [Number, String],
                default: 200
            },
            id: {
                type: String,
                default: uuid()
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
                remote: null,
            };
        },
        watch: {
            url: {
                handler (url) {
                    this.$nextTick(() => {
                        url && this.load(url)
                    })
                },
            },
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
            init() {
                // 判断是否自定义组件去初始化
                const isMy = config.myComponent.includes(this.name);
                if(isMy) {
                    this.load(this.url);
                }
                this.updateOption();
            },
            // 加载
            async load (url) {
                const com = defineAsyncComponent(() => loadModule(url, {
                    moduleCache: {
                        vue: Vue
                    },
                    async getFile(url) {
                        const res = await fetch(url);
                        if ( !res.ok )
                            throw Object.assign(new Error(res.statusText + ' ' + url), { res });
                        return  Promise.resolve(res.text());
                    },
                    addStyle(textContent) {
                        const style = Object.assign(document.createElement('style'), { textContent });
                        const ref = document.head.getElementsByTagName('style')[0] || null;
                        document.head.insertBefore(style, ref);
                    },
                }));
                this.remote = markRaw(com);
            }
        }

    };
})();