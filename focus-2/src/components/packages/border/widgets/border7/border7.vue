<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox7 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox7>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox7 } from '@kjgl77/datav-vue3';
export default create({
  name: "border7",
  components: { BorderBox7 },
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
