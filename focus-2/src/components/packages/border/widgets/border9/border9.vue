<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox9 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox9>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox9 } from '@kjgl77/datav-vue3';
export default create({
  name: "border9",
  components: { BorderBox9 },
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
