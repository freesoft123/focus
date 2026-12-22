<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox1 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox1>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox1 } from '@kjgl77/datav-vue3';
export default create({
  name: "border1",
  components: { BorderBox1 },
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
