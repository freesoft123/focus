<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Decoration9 ref="myComponent" :color="decorationColor" :style="decorationStyle">
        <div color-green font-600 :style="fontStyle" bg="~ dark/0">
          {{decorationTitle}}
        </div>
      </Decoration9>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { Decoration9 } from '@kjgl77/datav-vue3';
export default create({
  name: "decoration9",
  components: { Decoration9 },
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
      this.fontStyle["text-shadow"] = '0 0 3px #7acaec';
      this.updateSize();
    },
    updateSize () {
      this.decorationStyle.width = this.width + 'px';
      this.decorationStyle.height = this.height + 'px';
    }
  }
});

</script>
