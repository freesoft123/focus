<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration2 ref="myComponent" :color="decorationColor" :reverse="decorationReverse" :style="decorationStyle"></Decoration2>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration2 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration2",
  components: { Decoration2 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.decorationColor = {...option}.color;
      this.decorationReverse = {...option}.reverse;
      this.updateSize();
    },
    updateSize () {
      this.decorationStyle.width = this.width + 'px';
      this.decorationStyle.height = this.height + 'px';
    }
  }
});

</script>
