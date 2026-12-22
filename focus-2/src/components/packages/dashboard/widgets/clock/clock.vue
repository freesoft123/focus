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
  name: "clock",
  methods: {
    updateOption () {
      const _this = this;
      const option = deepClone(this.option);
      if (option && typeof option === 'object') {
        option.animationDurationUpdate = 300;
        this.myChart.setOption(option);
      }
      setInterval(function () {
        var date = new Date();
        var second = date.getSeconds();
        var minute = date.getMinutes() + second / 60;
        var hour = (date.getHours() % 12) + minute / 60;
        _this.myChart.setOption({
          animationDurationUpdate: 300,
          series: [
            {
              name: 'hour',
              animation: hour !== 0,
              data: [{ value: hour }]
            },
            {
              name: 'minute',
              animation: minute !== 0,
              data: [{ value: minute }]
            },
            {
              animation: second !== 0,
              name: 'second',
              data: [{ value: second }]
            }
          ]
        });
      }, 1000);
    },
    updateSize () {
      this.myChart.resize();
    }
  }
});

</script>
