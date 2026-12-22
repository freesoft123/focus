<template>
  <div class="background">
    <el-container>
      <el-main style="overflow: hidden;">
        <div  class="container">
          <router-view v-slot="{ Component }">
            <keep-alive>
              <component :is="Component"></component>
            </keep-alive>
          </router-view>
        </div>
      </el-main>
      <el-footer>
        <div  class="footer">
          <a href="http://apolloo.cn/about-us.html" target="_blank" rel="noopener noreferrer" style="color: #fdfdfd;margin-right: 30px;text-decoration:none;">关于我们</a>
          <a href="http://apolloo.cn/contact-us.html" target="_blank" rel="noopener noreferrer" style="color: #fdfdfd;margin-right: 30px;text-decoration:none;">联系我们</a>
          <a href="http://apolloo.cn/user-agrement.html" target="_blank" rel="noopener noreferrer" style="color: #fdfdfd;margin-right: 30px;text-decoration:none;">用户使用声明</a>
          <div style="margin-top: 10px">
            <a style="margin-right: 30px">Copyright © 2023-2027 apolloo.cn版权所有</a>
          </div>
          <div style="margin-top: 10px;display: flex;align-items: center;">
            <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener noreferrer" style="color: #fdfdfd;margin-right: 30px;text-decoration:none;">京ICP备2023019753号-3</a>
            <img src="../../assets/img/wangan.png" style="object-fit: contain;width: 15px;height: 15px;">&nbsp;
            <a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=11010102007410" target="_blank" rel="noopener noreferrer" style="color: #fdfdfd;margin-right: 30px;text-decoration:none;">京公网安备11010102007410号</a>
          </div>
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script>
export default {
  name: "theFront",
  data () {
    return {

    }
  }
}
</script>

<style lang="scss" scoped>
.background {
  width: 100%;
  height: 100%;
  background: url("../../assets/img/login.jpg");
  background-size:100% 100%;
  position: fixed;
  top: 0;
  left: 0;
}
.container {
  width: 380px;
  height: 500px;
  background:#00000090;
  text-align: center;
  border-radius: 10px;
  padding-top: 25px;
  margin-top: 8%;
  margin-left: 60%;
}
.footer {
  margin-top: 3%;
  margin-left: 30%;
  color:#fdfdfd;
  font-size: 13px;
}
</style>