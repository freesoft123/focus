<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :ref="id"
         :style="chartStyle">
      <div ref="marquee">
        <div  class="marquee-container">
          <div  class="marquee-content" ref="myComponent">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import create from "../create";
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "marquee",
  computed:{
    scrollTime () {
      return this.component.scrollTime;
    },
    againTime () {
      return this.component.scrollTime*1000 + 1000;
    }
  },
  watch: {
    scrollTime () {
      this.marquee();
    },
  },
  methods: {
    updateOption () {
      const optionData = deepClone(this.dataComponent);
      const option = deepClone(this.option);
      this.$refs.myComponent.innerHTML = optionData.data;
      if (option && typeof option === 'object') {
        this.setOption(option);
      }
      this.updateSize();
    },
    updateSize () {
      this.$refs.marquee.style.width = this.width +"px";
      this.$refs.marquee.style.height = this.height + "px";
      this.marquee();
    },
    setOption(option) {
      var style = "";
      var attribute;
      for (attribute in option) {
        style = style + attribute + ":" + option[attribute] + ";"
      }
      this.$refs.marquee.style = style;
    },
    marquee () {
      const  _this = this;
      const  marquee = this.$refs.marquee;
      const  myComponent = this.$refs.myComponent;
      const  clientWidth = marquee.clientWidth;
      const  textWidth = myComponent.clientWidth;
      myComponent.style.left = clientWidth + 'px';
      setTimeout(() => {
        clearInterval(_this.component.check);
        textRoll()
      }, 0);
      function textRoll() {
        myComponent.style.transition = "left " + _this.scrollTime + "s linear";
        myComponent.style.left = -(textWidth) + 'px';
        _this.$nextTick(() => {
          _this.component.check = setInterval(() => {
            myComponent.style.transition = "none";
            myComponent.style.left = clientWidth + 'px';
            setTimeout(() => {
              myComponent.style.transition = "left " + _this.scrollTime + "s linear";
              myComponent.style.left = -(textWidth) + 'px';
            }, 0);
          }, _this.againTime);
        });
      }
    }
  }
});
</script>
<style>
.marquee-container {
  height: 1000px;
  position: relative;
  width: 100%;
  overflow: hidden;
}

.marquee-content {
  white-space: nowrap;
  line-height: 1000px;
  position: absolute;
}
</style>

