<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration12 ref="myComponent" :color="decorationColor" :style="decorationStyle" />
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration12 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration12",
  components: { Decoration12 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.decorationColor = {...option}.color;
      this.updateSize();
    },
    updateSize () {
      this.decorationStyle.width = this.width + 'px';
      this.decorationStyle.height = this.height + 'px';
    }
  }
});

</script>
