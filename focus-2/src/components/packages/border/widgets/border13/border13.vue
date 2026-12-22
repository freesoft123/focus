<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox13 ref="myComponent" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox13>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox13 } from '@kjgl77/datav-vue3';
export default create({
  name: "border13",
  components: { BorderBox13 },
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
