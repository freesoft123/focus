<template>
  <div class="saving-wrapper"
       v-if="tosave">
    <div class="saving-box">
      <span>Apolloo</span>
      <span>大</span>
      <span>屏</span>
      <span>设</span>
      <span>计</span>
      <span>器</span>
    </div>
    <div class="saving_title">保存中…</div>
  </div>
</template>

<script>
export default {
  name: 'savingTip',
  data () {
    return {
      tosave: false
    }
  },
  methods: {
    show () {
      this.tosave = true;
    },
    hide () {
      this.tosave = false;
    }
  }
}
</script>

<style>
.saving-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  background-color: rgba(21,26,38,0.5);
}

.saving-wrapper .saving-box {
  position: fixed;
  left: calc(50% - 250px);
  top: calc(50% - 100px);
  margin: 0 auto;
  width: 500px;
  height: 200px;
  text-align: center;
  vertical-align: center;
  font-weight: bold;
  color: #509EFF;
  font-size: 35px;
}

.saving-wrapper .saving-box > span {
  opacity: 0.4;
  display: inline-block;
  animation: bouncingLoader 1s infinite alternate;
}

.saving-wrapper .saving-box > span:nth-child(2) {
  animation-delay: 0.1s;
}

.saving-wrapper .saving-box > span:nth-child(3) {
  animation-delay: 0.2s;
}

.saving-wrapper .saving-box > span:nth-child(4) {
  animation-delay: 0.3s;
}

.saving-wrapper .saving-box > span:nth-child(5) {
  animation-delay: 0.4s;
}

.saving-wrapper .saving-box > span:nth-child(6) {
  animation-delay: 0.5s;
}

.saving-wrapper .saving-box > span:nth-child(7) {
  animation-delay: 0.6s;
}

@keyframes bouncingLoader {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(25px);
  }

  100% {
    transform: translateY(0);
  }
}

.saving-wrapper .saving_title {
  font-weight: bold;
  z-index: 1002;
  position: absolute;
  top: 50%;
  margin-top: 15px;
  color: #509eff;
  font-size: 18px;
  width: 100%;
  height: 30px;
  text-align: center;
  opacity: 0.4;
  line-height: 30px;
}
</style>