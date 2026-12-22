<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox3 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox3>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox3 } from '@kjgl77/datav-vue3';
export default create({
  name: "border3",
  components: { BorderBox3 },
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
