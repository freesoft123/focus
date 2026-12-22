<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <BorderBox11 ref="myComponent" :title="borderTitle" :titleWidth="borderTitleWidth" :color="borderColor" :backgroundColor="borderBackgroundColor"></BorderBox11>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { BorderBox11 } from '@kjgl77/datav-vue3';
export default create({
  name: "border11",
  components: { BorderBox11 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.borderTitle = {...option}.title;
      this.borderTitleWidth = {...option}.titleWidth;
      this.borderColor = {...option}.color;
      this.borderBackgroundColor = {...option}.backgroundColor;
    },
    updateSize () {
      this.$refs.myComponent.initWH();
    }
  }
});

</script>
