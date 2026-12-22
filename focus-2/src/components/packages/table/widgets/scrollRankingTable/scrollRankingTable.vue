<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <scroll-ranking-board :style="sizeStyle" :config="config1"></scroll-ranking-board>
    </div>
  </div>
</template>
<script>
import { deepClone } from '@/assets/js/utils/utils';
import create from "../create";
import { ScrollRankingBoard } from '@kjgl77/datav-vue3';
export default create({
  name: "scroll-ranking-table",
  components: { ScrollRankingBoard },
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