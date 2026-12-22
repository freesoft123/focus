<template>
  <component :is="activeComponentName+'Option'"></component>
</template>

<script>
import screenOptions from '@/components/packages/screen/options/screenOptions';
import echartOptions from '@/components/packages/echarts/options/echartOptions';
import textOptions from "@/components/packages/text/options/textOptions";
import mediaOptions from "@/components/packages/media/options/mediaOptions";
import dashboardOptions from "@/components/packages/dashboard/options/dashboardOptions";
import borderOptions from "@/components/packages/border/options/borderOptions"
import decorationOptions from "@/components/packages/decoration/options/decorationOptions";
import mapOptions from "@/components/packages/map/options/mapOptions";
import tableOptions from "@/components/packages/table/options/tableOptions"
import customOptions from "@/components/packages/custom/options/customOptions";
export default {
  name: "widget-setting",
  mixins: [screenOptions, echartOptions, textOptions, mediaOptions,
           dashboardOptions, borderOptions, decorationOptions,
           mapOptions, tableOptions, customOptions],
  inject: ["contain"],
  data () {
    return {
    }
  },
  computed: {
    activeComponentName () {// eslint-disable-next-line
      this.contain.activeTab = '0';
      if (this.contain.activeObj.component !== undefined) {
        return this.contain.activeObj.component.name;
      } else {
        return 'screen'
      }
    },
  },
  methods: {
  }
}
</script>

<style lang="scss" scoped>
</style>