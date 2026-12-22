<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <div ref="myComponent"></div>
    </div>
  </div>
</template>

<script>
import create from "../create";
import dayjs from 'dayjs';
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "datetime",
  computed:{
    dateFormat () {
      return this.component.format;
    }
  },
  watch: {
    dateFormat () {
      this.showCurrentTime();
    },
  },
  methods: {
    updateOption () {
      const option = deepClone(this.option);
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();
      this.showCurrentTime();
    },
    updateSize () {
      this.$refs.myComponent.style.width = this.width +"px";
      this.$refs.myComponent.style.height = this.height + "px";
    },
    setOption (option) {
      var style = "";
      var attribute;
      for (attribute in option) {
        style = style + attribute + ":" + option[attribute] + ";"
      }
      this.$refs.myComponent.style = style;
    },
    showCurrentTime () {
      let _this = this;
      clearInterval(this.component.check);
      this.$nextTick(() => {
        _this.component.check = setInterval(() => {
          const dateFormat = _this.component.format;
          if (_this.$refs.myComponent) {
            _this.$refs.myComponent.innerHTML = dayjs().format(dateFormat);
          } else {
            clearInterval(_this.component.check);
          }
        }, 1000);
      })
    }
  }
});

</script>
