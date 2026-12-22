<template>
  <div class="nav-main" v-resize="winResize">
    <canvas id="nav-canvas"
            style="position: absolute; z-index: -1; left: 0;"></canvas>
    <span v-for="(item,index) in navs"
          :key="index"
          class="nav-span">
      <a class="nav-link"
         :class="{ 'nav-active': index === activeIndex }"
         @click="toggleNav(item,index)">
         <i class="iconFamily icon-screen" v-if="item.icon == 'icon-screen'" />
         <i class="iconFamily icon-category" v-else-if="item.icon == 'icon-category'" />
         <i class="iconFamily icon-components" v-else-if="item.icon == 'icon-components'" />
         <i class="iconFamily icon-database" v-else-if="item.icon == 'icon-database'" />
         <i class="iconFamily icon-map" v-else-if="item.icon == 'icon-map'" />
         <i class="iconFamily icon-media" v-else-if="item.icon == 'icon-media'" />
         <i class="iconFamily icon-user" v-else-if="item.icon == 'icon-user'" />
        {{ item.name }}
      </a>
    </span>
  </div>
</template>

<script>
import { NavCanvas } from "./nav-canvas";

export default {
  data () {
    return {
      nc: null,
      navs: [{
        icon: 'icon-screen',
        name: '大屏管理',
        path: '/screen'
      }, {
        icon: 'icon-category',
        name: '分类管理',
        path: '/category'
      }, {
        icon: 'icon-components',
        name: '组件管理',
        path: '/components'
      }, {
        icon: 'icon-database',
        name: '数据源管理',
        path: '/database'
      }, {
        icon: 'icon-map',
        name: '地图管理',
        path: '/map'
      }, {
        icon: 'icon-media',
        name: '媒体管理',
        path: '/media'
      },  {
        icon: 'icon-user',
        name: '用户管理',
        path: '/user'
      }],
      activeNav: null,
      activeIndex: 0,
    }
  },
  mounted () {
    let index = this.navs.findIndex(ele => ele.path === this.$route.path);//找到当前tab标签，实现刷新后tab标签和tab页面显示一致
    this.activeNav = this.navs[index];
    this.activeIndex = index;
    this.nc = new NavCanvas("nav-canvas", ".nav-main .nav-span", this.activeIndex);
    //窗口改变大小时改变canvas大小以适应窗口长度
    /*window.onresize= ()=>{  //window.onresize只能在一个组件中使用，多个组件使用会出现覆盖情况
      this.winResize();
    }*/
  },
  directives: {
    //自定义resize指令，用于窗口改变大小时改变canvas大小以适应窗口长度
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
  methods: {
    toggleNav (nav, index) {
      this.activeNav = nav;
      this.activeIndex = index;
      this.nc.toggle(this.activeIndex);
      this.$emit('change', nav);
    },
    winResize () {
      this.nc.resize();
    }
  }
}
</script>

<style lang="scss" scoped>
.nav-main {
  z-index: 1024;
  position: absolute;
  display: flex;
  user-select: none;
  margin: 0px;
  width: 100%;
  height: 50px;
  bottom: 6px;
  border:none;
  .nav-span {
    .nav-link {
      transition: color 0.2s;
      text-decoration: none !important;
      display: block;
      color: #b9c2cc;
      width: auto;
      min-width: 120px;
      line-height: 50px;
      font-size: 15px;
      text-align: center;
      cursor: pointer;
      padding: 0 30px;

      &.nav-active,
      &:hover {
        color: #fff !important;
      }
    }
  }
}
</style>