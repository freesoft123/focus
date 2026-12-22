<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <digital-flop style="width:100%;height:100%;" :config="config1"></digital-flop>
    </div>
  </div>
</template>
<script>
import { deepClone } from '@/assets/js/utils/utils';
import create from "../create";
import { DigitalFlop } from '@kjgl77/datav-vue3';
export default create({
  name: "flop",
  components: { DigitalFlop },
  computed: {
    config1 () {
      var obj = {};
      const optionData = deepClone(this.dataChart);
      const option = deepClone(this.option);
      obj.number = optionData.data;
      obj.content = option.content;
      obj.style = {
        ...option,
        fill: "#00fdfa",
      }
      return obj;
    }
  },
  methods: {
    updateOption () {

    }
  }
});

</script>

<style scoped>

</style>