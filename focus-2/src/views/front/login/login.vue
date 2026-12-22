<template>
  <el-tabs v-model="activeName" type="" class="login-tabs">
    <el-tab-pane label="密码登录" name="first"></el-tab-pane>
    <el-tab-pane label="免密登录" name="second"></el-tab-pane>
    <el-tab-pane label="微信登录" name="third"></el-tab-pane>
  </el-tabs>
  <template v-if="activeName=='first'">
    <el-form label-position="left"
             size="default"
             ref="loginForm"
             :model="loginForm"
             :rules="loginRules"
             style="margin-left: 10px">
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-form-item prop="username">
            <el-input v-model="loginForm.username"
                      placeholder="用户名"
                      style="width: calc(100% - 10px);">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-form-item prop="password">
            <el-input show-password
                      type="password"
                      v-model="loginForm.password"
                      placeholder="请输入密码"
                      style="width: calc(100% - 10px);">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-button
              :loading="loading"
              :disabled="!checked"
              type="primary"
              style="width:calc(100% - 10px);margin-bottom:5px;margin-left: -10px"
              @click.prevent="handleLogin">
            登  录
          </el-button>
          <div style="display: flex;justify-content: space-between;align-items:center;color:#fdfdfd;font-size:12px;">
            <el-checkbox v-model="checked" label="同意用户使用声明条款" size="small" />
            <a @click="handleToRegister" style="font-style:oblique;margin-right:12px;margin-top:-3px;cursor:pointer">没有账号?去注册</a>
          </div>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
    </el-form>
  </template>
  <template v-if="activeName=='second'">
    <el-form label-position="left"
             size="default"
             ref="phoneForm"
             :model="phoneForm"
             :rules="phoneRules"
             style="margin-left: 10px">
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-form-item prop="phone">
            <el-input autocomplete
                      v-model="phoneForm.phone"
                      placeholder="手机号"
                      style="width: calc(100% - 10px);">
              <template #prepend>
                <el-dropdown trigger="click" @command="handleCommand">
                  <span class="el-dropdown-idd">
                    {{ phoneForm.prepend }}<el-icon class="el-icon--right"><el-icon-caretbottom /></el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu style="height: 180px;margin-right: 10px;background-color: rgba(54,55,59,.82)">
                      <el-dropdown-item command="+86">+86 中国</el-dropdown-item>
                      <el-dropdown-item command="+1">+1 美国</el-dropdown-item>
                      <el-dropdown-item command="+1">+1 加拿大</el-dropdown-item>
                      <el-dropdown-item command="+852">+852 中国香港</el-dropdown-item>
                      <el-dropdown-item command="+853">+853 中国澳门</el-dropdown-item>
                      <el-dropdown-item command="+886">+886 中国台湾</el-dropdown-item>
                      <el-dropdown-item command="+81">+81 日本</el-dropdown-item>
                      <el-dropdown-item command="+65">+65 新加坡</el-dropdown-item>
                      <el-dropdown-item command="+44">+44 英国</el-dropdown-item>
                      <el-dropdown-item command="+49">+49 德国</el-dropdown-item>
                      <el-dropdown-item command="+61">+61 澳大利亚</el-dropdown-item>
                      <el-dropdown-item command="+33">+33 法国</el-dropdown-item>
                      <el-dropdown-item command="+82">+82 韩国</el-dropdown-item>
                      <el-dropdown-item command="+91">+91 印度</el-dropdown-item>
                      <el-dropdown-item command="+46">+46 瑞典</el-dropdown-item>
                      <el-dropdown-item command="+60">+60 马来西亚</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-form-item prop="captcha">
            <el-input v-model="phoneForm.captcha"
                      placeholder="6位数字验证码"
                      style="width: calc(100% - 10px);">
              <template #append>
                <span class="el-dropdown-captcha" @click="handleSendSM">
                  {{sendSM}}
                </span>
              </template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
      <el-row>
        <el-col :span="3"></el-col>
        <el-col :span="18">
          <el-button
              :loading="loading"
              :disabled="!checked1"
              type="primary"
              style="width:calc(100% - 10px);margin-bottom:5px;margin-left: -10px"
              @click.prevent="handleCaptchaLogin">
            登  录/注  册
          </el-button>
          <div style="display: flex;justify-content: space-between;align-items: center;color:#fdfdfd;font-size: 12px;">
            <el-checkbox v-model="checked1" label="同意用户使用声明条款" size="small" />
          </div>
        </el-col>
        <el-col :span="3"></el-col>
      </el-row>
    </el-form>
  </template>
</template>

<script>
import store from "store";
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "toLogin",
  data () {
    return {
      loginForm: {
        username: "",
        password: "",
      },
      loginRules: {
        username: [
          {
            required: true,
            message: '请输入用户名',
            trigger: 'blur'
          },
          {
            pattern: /^[a-zA-Z][a-zA-Z0-9]{0,9}$/,
            message: '用户名不正确',
            trigger: 'blur'
          }
        ],
        password: [
          // 非空
          {
            required: true,
            message: '请输入密码',
            trigger: 'blur'
          },
          {
            pattern: /^(?![\d]+$)(?![a-zA-Z]+$)(?![^\da-zA-Z]+$)([^\u4e00-\u9fa5\s]){5,20}$/,
            message: '密码不正确',
            trigger: 'blur'
          }
        ]
      },
      phoneForm: {
        prepend: "+86",
        phone: "",
        captcha: "",
      },
      phoneRules: {
        phone: [
          // 非空
          {
            required: true,
            message: '请输入手机号',
            trigger: 'blur'
          },
          {
            pattern: /^(1[34578]\d{9})$/,
            message: '请输入正确的手机号',
            trigger: 'blur'
          },
        ],
        captcha: [
          // 非空
          {
            required: true,
            message: '请输入6位数字验证码',
            trigger: 'blur'
          },
          {
            pattern: /^[0-9]{6}$/,
            message: '请输入正确的验证码',
            trigger: 'blur'
          },
        ]
      },

      activeName: "first",
      sendSM: "获取验证码",
      checked: false,
      checked1: false,
      clicked: false,
      loading: false
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        const params = {
          username: this.loginForm.username,
          password: this.loginForm.password
        }
        httpRequest({
          url: '/login',
          method: 'get',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            let { token } = data;
            store.set('isAuthenticated', true);
            store.set('token', token);
            store.set('username', this.loginForm.username);
            this.loading = false;
            this.$router.push({ path: '/screen' });
          } else {
            this.loading = false;
            let { ErrMsg } = data;
            if (ErrMsg == null) {
              this.$message.error("用户名为空");
            } else {
              this.$message.error(ErrMsg);
            }
          }
        }).catch(err => {
          this.loading = false;
          console.log(err);
        });
      })
    },
    handleCaptchaLogin() {
      this.$refs.phoneForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        const params = {
          targetPhone: this.phoneForm.prepend + this.phoneForm.phone,
          captcha: this.phoneForm.captcha
        }
        httpRequest({
          url: '/captchalogin',
          method: 'get',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            let { username, token } = data;
            store.set('isAuthenticated', true);
            store.set('token', token);
            store.set('username', username);
            this.loading = false;
            this.$router.push({ path: '/screen' });
          } else {
            let { ErrMsg } = data;
            this.$message.error(ErrMsg);
            this.loading = false;
          }
        }).catch(err => {
          this.loading = false;
          console.log(err);
        });
      })
    },
    handleToRegister() {
      this.$router.push({ path: '/register' });
    },
    handleCommand(command) {
      this.phoneForm.prepend = `${command}`;
    },
    handleSendSM() {
      if (this.clicked == false) {
        this.clicked = true;
        let totalTime = 60;
        this.sendSM = totalTime + "S后重新获取";
        let timer = setInterval(() => {
          totalTime -= 1;
          this.sendSM = totalTime + "S后重新获取";
          if (totalTime <= 0) {
            clearInterval(timer);
            this.sendSM = "重新获取验证码";
            this.clicked = false;
          }
        }, 1000);
        const params = {
          targetPhone: this.phoneForm.prepend + this.phoneForm.phone,
        }
        httpRequest({
          url: '/sendSM',
          method: 'get',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == 'OK') {
            console.log('短信发送成功!');
          } else {
            this.$message.error('短信发送失败!');
          }
        }).catch(err => {
          this.$message.error('短信发送失败!');
          console.log(err);
        });
      }
    }
  }
}
</script>

<style lang="scss" scoped>
:deep(.el-checkbox__input.is-checked+.el-checkbox__label) {
  color: #fff !important;
}
:deep(.el-input) {
  &:hover {
    box-shadow: 0 0 0 1px rgba(54,55,59,.82) !important;
    border-radius: 5px !important;
  }
  &__wrapper {
    padding: 0 !important;
    background-color: rgba(54,55,59,.82) !important;
    box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
    overflow: hidden !important;
  }
  &__inner {
    background-color:  rgba(54,55,59,.62);
    color: hsla(0, 0%, 100%, .82) !important;
    border-color:rgba(54,55,59,.62) !important;
    text-align: left !important;
    padding-left: 10px !important;
  }
}
.login-tabs {
  margin-top: 120px;
  margin-left: 60px;
  height: 80px;
  background: transparent !important;
  :deep(.el-tabs__active-bar) {
    height: 2px !important;
    width: 30px !important;
    margin-left: 15px;
    background-color: #409EFF !important;
    animation: el-tabs-active-bar 0.3s ease-in-out !important;
  }
  :deep(.el-tabs__header) {
    .el-tabs__nav-wrap {
      .el-tabs__nav-scroll {
        background: transparent !important;
      }
      &:after {
        background-color: transparent;
      }
    }
    .el-tabs__item {
      color:hsla(0, 0%, 100%, .82) !important;
      background: transparent !important;
      text-align: center;
      font-size: 15px !important;
      &:hover {
        color: #ffffff !important;
        background: transparent !important;
      }
      &.is-active {
        color:rgba(64,158,255, .82) !important;
        font-weight: 700 !important;
        background: transparent !important;
        &:hover {
          color: #409eff !important;
          font-weight: 900 !important;
          background: transparent !important;
        }
     }
   }
  }
}
:deep(.el-input-group__prepend) {
  background: rgba(54,55,59,0.92) !important;
  box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
  padding: 0px 10px !important;
  border: 0px !important;
}
:deep(.el-input-group__append) {
  background: rgba(54,55,59,0.92) !important;
  box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
  padding: 0px 10px !important;
  border: 0px !important;
}
:deep(.el-dropdown-menu__item) {
  line-height: 20px;
  color: var(--el-color-white);
  padding: 5px 10px;
}
.el-dropdown-captcha {
  cursor: pointer;
  color: var(--el-color-white);
  background: transparent !important;
  display: flex;
  align-items: center;
}
.el-dropdown-idd {
  cursor: pointer;
  color: var(--el-color-white);
  background: transparent !important;
  display: flex;
  align-items: center;
}
</style>