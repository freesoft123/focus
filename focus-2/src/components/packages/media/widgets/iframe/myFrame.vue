<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <iframe ref="myComponent" seamless></iframe>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "myFrame",
  methods: {
    updateOption () {
      const optionData = deepClone(this.dataComponent);
      const option = deepClone(this.option);
      this.$refs.myComponent.src = optionData.data;
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();
    },
    updateSize () {
      this.$refs.myComponent.width = this.width + "px";
      this.$refs.myComponent.height = this.height + "px";
    },
    setOption(option) {
      var style = "";
      var attribute;
      for (attribute in option) {
        style = style + attribute + ":" + option[attribute] + ";"
      }
      this.$refs.myComponent.style = style;
    }
  }
});

</script>
