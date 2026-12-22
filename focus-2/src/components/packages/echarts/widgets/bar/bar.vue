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
export default create({
  name: "bar",
  methods: {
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
