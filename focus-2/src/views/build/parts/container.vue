<template>
  <div class="container"
       :style="containerStyle"
       id="container"
       @mousedown.stop="contain.handleInitActive()"
       ref="container"
       v-resize="initSize"
       @dragover="handleDragover($event)"
       @drop="handleDrop($event)">
    <div class="grade"
         v-if="gradeFlag || contain.config.gradeShow"></div>
    <widgets ref="widgets"
             :nav="contain.list"></widgets>
  </div>
  <loading ref="loading"></loading>
  <saving ref="saving"></saving>
</template>

<script>
import widgets from './widgets';
import loading from "./loading";
import saving from "./saving";
export default {
  name: "widgetsContainer",
  inject: ["contain"],
  props: {
    target: String,
    option: Object,
    id: [String, Number]
  },
  provide () {
    return {
      contain: this.contain,
      container: this
    };
  },
  data () {
    return {
      gradeFlag: false
    }
  },
  mounted () {
    this.initSize();
  },
  directives: {
    //自定义resize指令，用于窗口改变大小时改变canvas,sketchRuler大小以适应窗口长度
    resize: {
      mounted(el, binding) {
        const onResizeCallback = binding.value;
        window.addEventListener("resize",()=>{
          onResizeCallback();
          //binding.instance.winResize()//指令不传参时用这一条语句即可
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
    widgets,
    loading,
    saving
  },
  computed: {
    //计算中央可视化大屏比例
    containerStyle () {
      return Object.assign({
        width: '100%',
        height: '100%',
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
    isBuild () {
      return this.$route ? this.$route.name === 'build' : false;
    }
  },
  methods:{
    // 初始化标尺数值
    initSize () {
      this.$nextTick(() => {
        this.contain.canvas.Width = this.contain.config.width;
        this.contain.canvas.Height = this.contain.config.height;
        this.contain.sketchRuler.width = this.getTargetDom().offsetWidth;
        this.contain.sketchRuler.height = this.getTargetDom().offsetHeight;
        this.contain.handleResize && this.contain.handleResize();
      })
    },
    getTargetDom () {
      let target = this.target || (this.isBuild ? '#section' : 'body')
      return document.querySelector(target)
    },
    handleDragover (event) {
      event.preventDefault();
    },
    handleDrop (event) {
      event.preventDefault();
      var from = event.dataTransfer.getData("from");//区分拖拽源，来自widgets的拖拽才进行响应
      if (from === "menu-widgets") {
        var data = event.dataTransfer.getData("item");
        var obj = JSON.parse(data);
        let left = event.offsetX - obj.component.width / 2;
        let top = event.offsetY - obj.component.height / 2;
        obj.component.left = left;
        obj.component.top = top;
        this.contain.nav.unshift(obj);
        setTimeout(() => this.contain.selectNav(obj.index));
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.container {
  position:relative;
  .grade {
    width: 100%;
    height: 100%;
    background-size: 30px 30px, 30px 30px;
    background-image: linear-gradient(hsla(0, 0%, 100%, .1) 1px, transparent 0), linear-gradient(90deg, hsla(0, 0%, 100%, .1) 1px, transparent 0);
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right:0
  }
}
</style>