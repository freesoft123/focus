<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox8 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor" :reverse="borderReverse"></BorderBox8>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox8 } from '@kjgl77/datav-vue3';
export default create({
  name: "border8",
  components: { BorderBox8 },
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
