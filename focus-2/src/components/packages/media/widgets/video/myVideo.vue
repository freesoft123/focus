<template>
  <div :class="animateStyle"
       :style="sizeStyle">
    <div :id="id"
         :style="chartStyle">
      <!--video id="videoPlayer" width="100%" height="100%" class="video-js">
        不支持该类型的视频
      </video-->
    </div>
  </div>
</template>

<script>

import videojs from 'video.js'
import 'video.js/dist/video-js.css';
import 'videojs-flash'; // 播放rtmp流
import 'videojs-contrib-hls'; //播放HLS格式的视频
import create from "../create";
import { deepClone } from '@/assets/js/utils/utils';
export default create({
  name: "myVideo",
  methods: {
    updateOption () {
      function getRandomInt(min, max) {
        return Math.floor(Math.random()*(max-min+1))+min;
      }
      const optionData = deepClone(this.dataComponent);
      const option = deepClone(this.option);
      let elementID = 'videoPlayer' + getRandomInt(1, 1000);
      if(this.myComponent) {
        if(this.myComponent.dispose) {
          this.myComponent.dispose();
          this.myComponent = null;
        }
        const newVideoElement = document.createElement('video');
        newVideoElement.id = elementID;
        newVideoElement.width = '100%';
        newVideoElement.height = '100%';
        newVideoElement.className = 'video-js';
        const videoDom = document.getElementById(this.id);
        videoDom.appendChild(newVideoElement);
      }
      let _this = this;
      setTimeout(() => {
        _this.myComponent = videojs(document.getElementById(elementID), option);
        _this.myComponent.src(optionData.data);
        _this.myComponent.play();
      }, 100);
      this.updateSize();
    },
    updateSize () {
    },
  },
  unmounted () {
    if(this.myComponent) {
      this.myComponent.dispose();
    }
  }
});

</script>
