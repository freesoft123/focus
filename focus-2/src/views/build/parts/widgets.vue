<template>
    <template v-for="(item) in nav" :key="item.index">
      <Suspense>
        <template #default>
          <vue-drag-resize   :isActive="isActive(item)"
                             :x="item.component.left"
                             :y="item.component.top"
                             :w="item.component.width"
                             :h="item.component.height"
                             :parentLimitation="true"
                             @clicked="handleClick(item)"
                             @dragging="handleDragging"
                             @dragstop="handleDragstop"
                             @resizing="handleResizing"
                             @resizestop="handleResizestop"
                             @dblclick="handleDblClick">
            <component  :is="item.component.name"
                        :id="item.index"
                        :ref="item.index"
                        v-bind="item"
                        :component="item.component"
                        :option="item.option"
                        :width="item.component.width"
                        :height="item.component.height"/>
          </vue-drag-resize>
        </template>
        <template #fallback>
          <div :style="{'position': 'absolute','top':item.component.top+'px','left':item.component.left+'px','color':'#fff'}">
            <h2>加载中...</h2>
          </div>
        </template>
      </Suspense>
    </template>
</template>

<script>
import echartComponents from '@/components/packages/echarts/widgets/echarts'
import textComponents from '@/components/packages/text/widgets/text'
import mediaComponents from '@/components/packages/media/widgets/media'
import dashboardComponents from "@/components/packages/dashboard/widgets/dashboard"
import borderComponents from  "@/components/packages/border/widgets/border"
import decorationComponents from "@/components/packages/decoration/widgets/decoration"
import mapComponents from "@/components/packages/map/widgets/map"
import tableComponents from "@/components/packages/table/widgets/table"
import customComponents from "@/components/packages/custom/widgets/custom"
import VueDragResize from '@/components/vue-drag-resize/vue-drag-resize'
export default {
  name: "dragWidgets",
  mixins: [echartComponents, textComponents, mediaComponents,
           dashboardComponents, borderComponents, decorationComponents,
           mapComponents, tableComponents, customComponents],
  inject: ["contain", 'container'],
  data () {
    return {
    }
  },
  created () {
    //this.init()
  },
  props: {
    nav: {
      type: Array,
      default: () => {
        return []
      }
    }
  },
  components: {
    VueDragResize
  },
  computed: {
    activeComponent () {
      return this.contain.activeObj.component || {}
    }
  },
  methods: {
    init () {
      //this.getFunction = getFunction
    },
    isActive (item) {
      return this.contain.active.includes(item.index);
    },
    handleClick(item) {
      this.contain.selectNav(item.index);
    },
    handleDragging({ left, top }) {
      this.container.gradeFlag = true;
      this.activeComponent.left = left;
      this.activeComponent.top = top;
    },
    handleDragstop() {
      this.container.gradeFlag = false;
    },
    handleResizing({ left, top, width, height }) {
      this.container.gradeFlag = true;
      this.activeComponent.left = left;
      this.activeComponent.top = top;
      this.activeComponent.width = width;
      this.activeComponent.height = height;
    },
    handleResizestop() {
      this.container.gradeFlag = false;
    },
    handleDblClick() {
      if (this.contain.configParams.minWidth == 0) {
        this.contain.configParams.configWidth = 300;
        this.contain.configParams.minWidth = 200;
      } else {
        this.contain.configParams.configWidth = 0;
        this.contain.configParams.minWidth = 0;
      }
      this.container.initSize();
    }
  }
}
</script>

<style scoped>
</style>