<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox10 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox10>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox10 } from '@kjgl77/datav-vue3';
export default create({
  name: "border10",
  components: { BorderBox10 },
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
