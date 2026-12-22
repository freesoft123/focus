<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox2 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox2>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox2 } from '@kjgl77/datav-vue3';
export default create({
  name: "border2",
  components: { BorderBox2 },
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
