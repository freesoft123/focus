<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration5 ref="myComponent" :color="decorationColor" :style="decorationStyle"></Decoration5>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration5 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration5",
  components: { Decoration5 },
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
