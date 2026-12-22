<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration3 ref="myComponent" :color="decorationColor" :style="decorationStyle"></Decoration3>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration3 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration3",
  components: { Decoration3 },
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
