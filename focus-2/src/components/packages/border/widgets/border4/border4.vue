<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox4 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor" :reverse="borderReverse"></BorderBox4>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox4 } from '@kjgl77/datav-vue3';
export default create({
  name: "border4",
  components: { BorderBox4 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.borderColor = {...option}.color;
      this.borderBackgroundColor = {...option}.backgroundColor;
      this.borderReverse = {...option}.reverse;
    },
    updateSize () {
      this.$refs.myComponent.initWH();
    }
  }
});

</script>
