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
import 'echarts/extension/bmap/bmap';
export default create({
  name: "bMap",
  methods: {
    loadMap() {
      return new Promise((resolve, reject) => {
        var script = document.createElement("script");
        const baiduMapAk = process.env.VUE_APP_BAIDU_MAP_AK || "";
        script.src = `https://api.map.baidu.com/api?v=3.0&ak=${encodeURIComponent(baiduMapAk)}&callback=initialize`;
        // ****为百度地图官网申请的密钥，请自行申请后替换
        document.body.appendChild(script);
        script.onload = function() {
          setTimeout(() => {
            resolve('true')
          },100);
        };
        script.onerror = function() {
          reject('false')
        };
      });
    },
    updateOption () {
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
