<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <a ref="myComponent"></a>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { markRaw } from 'vue';
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "hyperlink",
  methods: {
    updateOption () {
      markRaw(this.$refs.myComponent);
      const optionData = deepClone(this.dataComponent);
      const option = deepClone(this.option);
      this.$refs.myComponent.innerHTML = optionData.data;
      this.$refs.myComponent.href = this.component.linkHref;
      this.$refs.myComponent.target = this.component.linkTarget;
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();
    },
    updateSize () {
      this.$refs.myComponent.style.width = this.width +"px";
      this.$refs.myComponent.style.height = this.height + "px";
    },
    setOption(option) {
      var style = "";
      var attribute;
      for (attribute in option) {
        style = style + attribute + ":" + option[attribute] + ";"
      }
      this.$refs.myComponent.style = style;
    }
  }
});

</script>
