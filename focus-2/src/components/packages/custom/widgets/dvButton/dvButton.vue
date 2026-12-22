<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <Button  :color="color" :fontColor="fontColor" :fontSize="fontSize" :bg="bg" :border="border" :style="sizeStyle">{{content}}</Button>
    </div>
  </div>
</template>
<script>
import { deepClone } from '@/assets/js/utils/utils';
import create from "../create";
import { Button } from '@kjgl77/datav-vue3';
export default create({
  name: "dvButton",
  components: { Button },
  computed: {
    content () {
      const option = deepClone(this.option);
      return option.content;
    },
    color () {
      const option = deepClone(this.option);
      return option.color;
    },
    fontColor () {
      const option = deepClone(this.option);
      return option.fontColor;
    },
    fontSize () {
      const option = deepClone(this.option);
      return option.fontSize;
    },
    bg () {
      const option = deepClone(this.option);
      return option.bg;
    },
    border () {
      const option = deepClone(this.option);
      return option.border;
    }

  },
  methods: {
    updateOption () {
    },
    updateSize () {
      //this.$refs.myComponent.style.width = this.width + "px";
      //this.$refs.myComponent.style.height = this.height + "px";
    },
  }
});

</script>

<style scoped>

</style>