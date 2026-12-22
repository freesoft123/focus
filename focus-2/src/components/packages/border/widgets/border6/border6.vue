<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox6 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox6>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox6 } from '@kjgl77/datav-vue3';
export default create({
  name: "border6",
  components: { BorderBox6 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.borderColor = {...option}.color;
      this.borderBackgroundColor = {...option}.backgroundColor;
    },
    updateSize () {
      this.$refs.myComponent.initWH();
    }
  }
});

</script>
