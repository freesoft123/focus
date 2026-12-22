<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <el-carousel ref="myComponent"
                   :height="imgHeight"
                   :type="component.type"
                   :direction="component.direction"
                   :interval="component.interval"
                   :indicator-position="component.indicatorPosition"
                   :trigger="component.trigger"
                   :arrow="component.arrow"
                   motion-blur>
        <el-carousel-item v-for="(item,index) in imgList" :key="index">
          <img :src="item.path" width="100%" height="100%"/>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "carousel",
  computed: {
    imgList() {
      return this.dataComponent.data;
    },
    imgHeight() {
      return this.height + 'px';
    }
  },
  methods: {
    updateOption () {
      const option = deepClone(this.option);
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();
    },
    updateSize () {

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
