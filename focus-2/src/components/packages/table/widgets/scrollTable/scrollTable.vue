<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <scroll-board :style="sizeStyle" :config="config1"></scroll-board>
    </div>
  </div>
</template>
<script>
import { deepClone } from '@/assets/js/utils/utils';
import create from "../create";
import { ScrollBoard } from '@kjgl77/datav-vue3';
export default create({
  name: "scroll-table",
  components: { ScrollBoard },
  computed: {
    config1 () {
      var obj = {};
      const optionData = deepClone(this.dataComponent);
      const option = deepClone(this.option);
      let data = optionData.data;
      obj = {
        data,
        ...option,
      }
      return obj;
    }
  },
  methods: {
    updateOption () {
    },
    updateSize () {
    }
  }
});

</script>

<style scoped>

</style>