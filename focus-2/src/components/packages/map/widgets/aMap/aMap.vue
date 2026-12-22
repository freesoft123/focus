<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle"></div>
  </div>
</template>

<script>
import create from "../create";
import { deepClone } from '@/assets/js/utils/utils';
import 'echarts-extension-amap';
import AMapLoader from '@amap/amap-jsapi-loader';
export default create({
  name: "aMap",
  methods: {
    loadMap() {
      return new Promise((resolve, reject) => {
        window._AMapSecurityConfig = {
          securityJsCode: "7e3fd657429870f9b8c075b554339491",
        };
        AMapLoader.load({
          key: "f35497d633340f574610e1f14bb32952", // 申请好的Web端开发者Key，首次调用 load 时必填
          //version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
          plugins: ["AMap.Scale", "AMap.ToolBar", "AMap.ControlBar", "AMap.Geolocation", "AMap.MapType"], //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['...','...']
        }).then(() => {
          resolve('true');
        }).catch(err => {
          console.log(err);
          reject("false");
        })
      });
    },
    updateOption () {
      // 绘制图表
      const optionData = deepClone(this.dataChart);
      const option = deepClone(this.option);
      option.dataset.source = optionData.data;
      if (option && typeof option === 'object') {
        this.myChart.setOption(option);
      }
    },
    updateSize () {
      if (this.myChart && this.myChart.resize) {
        this.myChart.resize();
      }
    }
  }
});

</script>
