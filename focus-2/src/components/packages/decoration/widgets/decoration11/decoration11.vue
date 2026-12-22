<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration11 ref="myComponent" :color="decorationColor" :style="decorationStyle">
        <div :style="fontStyle">
          {{decorationTitle}}
        </div>
      </Decoration11>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration11 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration11",
  components: { Decoration11 },
  computed: {

  },
  methods: {
    updateOption () {
      const { option } = this;
      this.decorationColor = {...option}.color;
      this.decorationTitle = {...option}.title;
      this.fontStyle["color"] = option["font-color"];
      this.fontStyle["font-style"] = option["font-style"];
      this.fontStyle["font-size"] = option["font-size"];
      this.fontStyle["font-weight"] = option[ "font-weight"];
      this.updateSize();
    },
    updateSize () {
      this.decorationStyle.width = this.width + 'px';
      this.decorationStyle.height = this.height + 'px';
    }
  }
});

</script>
