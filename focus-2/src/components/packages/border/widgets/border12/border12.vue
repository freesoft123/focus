<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox12 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox12>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox12 } from '@kjgl77/datav-vue3';
export default create({
  name: "border12",
  components: { BorderBox12 },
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
