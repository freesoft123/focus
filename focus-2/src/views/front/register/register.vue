<template>
  <div class="register">
    <el-form label-width="70px"
             label-position="left"
             size="default"
             ref="regForm"
             :model="regForm"
             :rules="regRules">
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-form-item label="用户名" prop="username">
            <el-input autocomplete
                      v-model="regForm.username"
                      placeholder="请输入用户名"
                      style="width: calc(100% - 10px);">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2"></el-col>
      </el-row>
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-form-item label="密码" prop="password">
            <el-input show-password
                      type="password"
                      v-model="regForm.password"
                      placeholder="请输入密码"
                      style="width: calc(100% - 10px);">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2"></el-col>
      </el-row>
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-form-item label="确认密码" prop="repassword">
            <el-input show-password
                      type="password"
                      v-model="regForm.repassword"
                      placeholder="请再次输入密码"
                      style="width: calc(100% - 10px);">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="2"></el-col>
      </el-row>
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-form-item label="手机号" prop="phone">
            <el-input autocomplete
                      v-model="regForm.phone"
                      placeholder="请输入手机号"
                      style="width: calc(100% - 10px);">
              <template #prepend>
                <el-dropdown trigger="click" @command="handleCommand">
                  <span class="el-dropdown-idd">
                    {{ regForm.prepend }}<el-icon class="el-icon--right"><el-icon-caretbottom /></el-icon>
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
        <el-col :span="2"></el-col>
      </el-row>
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-form-item label="验证码" prop="captcha">
            <el-input v-model="regForm.captcha"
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
        <el-col :span="2"></el-col>
      </el-row>
      <el-row style="margin-bottom: 10px">
        <el-col :span="2"></el-col>
        <el-col :span="20">
          <el-button
              :loading="loading"
              type="primary"
              style="width: calc(100% - 10px);margin-bottom: 5px;margin-left: -10px"
              @click.prevent="handleRegister">
            {{ regText }}
          </el-button>
          <div style="display: flex;justify-content: flex-end;align-items: center;color:#fdfdfd;font-size: 12px;">
            <a @click="handleToLogin" style="font-style: oblique;margin-right: 10px;cursor: pointer">已有账号?去登录</a>
          </div>
        </el-col>
        <el-col :span="2"></el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "toRegister",
  data () {
    // 参数1: rule 对象, 是校验规则, 一般不用
    // 参数2: value 校验项的数据
    // 参数3: callback 回调函数, 决定是否校验通过
    const checkPwd = (rule, value, callback) => {
      if (value !== this.regForm.password) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }
    return {
      regForm: {
        username: "",
        password: "",
        repassword: "",
        prepend: "+86",
        phone: "",
        captcha: "",
      },
      regRules: {
        username: [
          {
            required: true,
            message: '请输入用户名',
            trigger: 'blur'
          },
          {
            pattern: /^[a-zA-Z][a-zA-Z0-9]{0,9}$/,
            message: '请输入 1 ~ 10 位的数字或字母, 不能以数字开头',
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
            message: '5-20位英文字母、数字或者符号（除空格），且字母、数字和标点符号至少包含两种',
            trigger: 'blur'
          }
        ],
        repassword: [
          // 非空
          {
            required: true,
            message: '请再次输入密码',
            trigger: 'blur'
          },
          {
            pattern: /^(?![\d]+$)(?![a-zA-Z]+$)(?![^\da-zA-Z]+$)([^\u4e00-\u9fa5\s]){5,20}$/,
            message: '5-20位英文字母、数字或者符号（除空格），且字母、数字和标点符号至少包含两种',
            trigger: 'blur'
          },
          // 自定义校验: 两次输入的密码是否一致
          {
            validator: checkPwd,
            trigger: 'blur'
          }
        ],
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

      sendSM: "获取验证码",
      clicked: false,
      regText: "注册",
      loading: false
    }
  },
  methods: {
    handleCommand(command) {
      this.regForm.prepend = `${command}`;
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
          targetPhone: this.regForm.prepend + this.regForm.phone,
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
    },
    handleRegister() {
      if (this.regText == "注册") {
        this.$refs.regForm.validate(async valid => {
          if (!valid) return;
          this.loading = true;
          const params = {
            username: this.regForm.username,
            password: this.regForm.password,
            targetPhone: this.regForm.prepend + this.regForm.phone,
            captcha: this.regForm.captcha
          }
          httpRequest({
            url: '/register',
            method: 'get',
            params: params
          }).then(res => {
            const data = res.data;
            let { result } = data;
            if (result == "OK") {
              this.loading = false;
              this.regText = "注册成功，去登录";
            } else {
              let { ErrMsg } = data;
              this.$message.error(ErrMsg);
              this.loading = false;
              this.regText = "注册失败，重新注册";
            }
          }).catch(err => {
            this.regText = "注册失败，重新注册";
            this.loading = false;
            console.log(err);
          });
        })
      } else if (this.regText == "注册成功，去登录") {
        this.regText = "注册";
        this.$router.push({ path: '/login' });
      } else if (this.regText == "注册失败，重新注册") {
        this.regText = "注册";
        this.$router.push({ path: '/register' });
      }
    },
    handleToLogin() {
      this.$router.push({ path: '/login' });
    }
  }
}
</script>

<style lang="scss" scoped>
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
:deep(.el-input-group__prepend) {
  background: rgba(54,55,59,0.92) !important;
  box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
  padding: 0px 10px;
  border: 0px;
}
:deep(.el-input-group__append) {
  background: rgba(54,55,59,0.92) !important;
  box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset !important;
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
.register {
  color: #ffffff;
  margin-top: 100px;
  background: transparent !important;
  :deep(.el-form-item) {
    &__label {
      color: #fff !important;
    }
  }
}
</style>
