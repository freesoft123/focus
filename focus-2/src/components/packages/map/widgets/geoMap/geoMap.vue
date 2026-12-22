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
import httpRequest from "@/assets/js/axios/axios";
export default create({
  name: "geoMap",
  methods: {
    loadMap() {
      return new Promise((resolve, reject) => {
        let url = this.pathMap;
        httpRequest({
          url: url,
          method: 'get',
        }).then(res => {
          this.dataMap = res.data;
          resolve('true')
        }).catch(err => {
          console.log(err);
          reject('false')
        });
      });
    },
    updateOption () {
      let mapName = "map" + Math.floor((Math.random()*1000)+1);
      this.$echarts.registerMap(mapName, this.dataMap);
      const optionData = deepClone(this.dataChart);
      const option = deepClone(this.option);
      option.geo.map = mapName;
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
