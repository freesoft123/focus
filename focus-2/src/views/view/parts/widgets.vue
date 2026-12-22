<template>
    <template v-for="(item) in nav" :key="item.index">
      <Suspense>
        <template #default>
          <div :style="{'position': 'absolute','top':item.component.top+'px','left':item.component.left+'px'}">
            <component  :is="item.component.name"
                        :id="item.index"
                        :ref="item.index"
                        v-bind="item"
                        :component="item.component"
                        :option="item.option"
                        :width="item.component.width"
                        :height="item.component.height"/>
          </div>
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
export default {
  name: "dragWidgets",
  mixins: [echartComponents, textComponents, mediaComponents, dashboardComponents,
           borderComponents, decorationComponents, mapComponents, tableComponents, customComponents],
  inject: ["contain", 'container'],
  data () {
    return {
    }
  },
  created () {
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
  },
  computed: {
  },
  methods: {
  }
}
</script>

<style scoped>
.vdr {
  position: absolute;
}
</style>