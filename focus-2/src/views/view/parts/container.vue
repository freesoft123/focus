<template>
  <div class="container"
       :style="containerStyle"
       id="container"
       ref="container"
       v-resize="initSize">
    <widgets ref="widgets"
             :nav="contain.list"></widgets>
  </div>
  <loading ref="loading"></loading>
</template>

<script>
import loading from "./loading";
import widgets from './widgets';
export default {
  name: "widgetsContainer",
  inject: ["contain"],
  provide () {
    return {
      contain: this.contain,
      container: this
    };
  },
  data () {
    return {
    }
  },
  mounted () {
  },
  directives: {
    //自定义resize指令，用于窗口改变大小时改变canvas,sketchRuler大小以适应窗口长度
    resize: {
      mounted(el, binding) {
        const onResizeCallback = binding.value;
        window.addEventListener("resize",()=>{
          onResizeCallback();
        })
      },
      unmounted(el, binding) {
        const onResizeCallback = binding.value;
        window.removeEventListener("resize",()=>{
          onResizeCallback();
        })
      }
    }
  },
  components:{
    loading,
    widgets
  },
  computed: {
    //计算中央可视化大屏比例
    containerStyle () {
      const widthVal = (this.contain.width / this.contain.config.width)
      const heightVal = (this.contain.height / this.contain.config.height)
      let scaleX = widthVal, scaleY = widthVal;
      let screen = this.contain.config.screen;
      if (screen == 'x') {// eslint-disable-next-line
        this.contain.viewStyle = {
          'overflow-y': 'auto'
        }
      } else if (screen == 'y') {
        scaleX = heightVal;
        scaleY = heightVal;// eslint-disable-next-line
        this.contain.viewStyle = {
          'overflow-x': 'auto'
        }
      } else if (screen == 'xy') {
        scaleX = widthVal;
        scaleY = heightVal;
      }
      return Object.assign({
        transform: `scale(${scaleX}, ${scaleY})`,
        width: (this.contain.config.width) + 'px',
        height: (this.contain.config.height) + 'px',
        backgroundColor: this.contain.config.backgroundColor
      }, (() => {
        if (this.contain.config.backgroundImage) {
          return {
            background: `url(${this.contain.config.backgroundImage}) 0% 0% / 100% 100% rgb(3, 12, 59)`,
          }
        }
        return
      })())
    },

  },
  methods:{
    //初始化数值
    initSize () {
      this.contain.width = document.body.clientWidth;
      this.contain.height = document.body.clientHeight;
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  -webkit-transform-origin: 0 0;
  transform-origin: 0 0;
  position:relative;
}
</style>