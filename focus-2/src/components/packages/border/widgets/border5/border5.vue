<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox5 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor" :reverse="borderReverse"></BorderBox5>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox5 } from '@kjgl77/datav-vue3';
export default create({
  name: "border5",
  components: { BorderBox5 },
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
