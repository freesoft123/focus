<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <component :is="remote" v-if="remote" :style="sizeStyle" />
    </div>
  </div>
</template>

<script>
import create from "../create";
//import { deepClone } from '@/assets/js/utils/utils';

export default create({
  name: "myComponent",
  methods: {
    updateOption () {
      /*const option = deepClone(this.option);
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();*/
    },
    updateSize () {
      //this.$refs.myComponent.style.width = this.width + "px";
      //this.$refs.myComponent.style.height = this.height + "px";
    },
    /*setOption(option) {
      var style = "";
      var attribute;
      for (attribute in option) {
        style = style + attribute + ":" + option[attribute] + ";"
      }
      this.$refs.myComponent.style = style;
    }*/
  }
});

</script>

<style scoped>

</style>