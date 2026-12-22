<template>
  <div class="client">
    <div class="header">
      <img src="../../assets/img/nav-img.png" alt="" style="width: 100%;height: 200px;">
      <div class="title">
        <p> </p>
      </div>
      <div class="user">
        <div style="margin-right: 5px">
          <el-popover
              :width="300"
              popper-style="box-shadow: rgb(14 18 22 / 35%) 0px 10px 38px -10px, rgb(14 18 22 / 20%) 0px 10px 20px -15px; padding: 10px;"
          >
            <template #reference>
              <el-avatar :size="30" :src="userForm.avatar" />
            </template>
            <template #default>
              <div style="color: #fdfdfd; display: flex; gap: 15px; flex-direction: column;justify-content: center; cursor:pointer">
                <span @click="handleInformation">完善资料</span>
                <span @click="handlePassword">修改密码</span>
                <el-divider style="margin: 0px" />
                <div style="display: flex;gap: 10px;" @click="handleLogout">
                  <img src="../../assets/img/logout.png" alt="" style="width: 20px;height: 20px;border-radius: 10px">
                  <span>登出</span>
                </div>
              </div>
            </template>
          </el-popover>
        </div>
        <div style="min-width: 90px">
          <span>{{userForm.username}}</span>
        </div>
      </div>
      <navCanvas @change="handleChange"></navCanvas>
    </div>
    <div class="main">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <component :is="Component"></component>
        </keep-alive>
      </router-view>
    </div>
  </div>
  <el-dialog title="完善资料"
             width="30%"
             v-model="show"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div style="width: 100%;height: 350px">
      <el-form label-width="65px"
               label-position="left"
               size="small"
               ref="userForm"
               :model="userForm"
               :rules="userRules">
        <el-row>
          <el-col :span="24">
            <el-form-item label="用户名称" prop="username">
              <el-input v-model="userForm.username"
                        style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="手机号">
              <el-input readonly
                        v-model="tuiMingxiu"
                        style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="userForm.email"
                        style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="头像">
              <div style="padding: 0px; width: 100%">
                <el-input  readonly
                           v-model="userForm.avatar"
                           size="small"
                           style="width: calc(100% - 10px);">
                  <template #append>
                    <el-upload
                        style="height: 23px;"
                        :on-success="onSuccess"
                        :on-progress="onProgress"
                        :on-error="onError"
                        :show-file-list="false"
                        :action="'/upload/?folder=avatar'"
                        :headers="headers">
                      <template #trigger>
                        <el-button size="small"
                                   :loading="loading"
                                   style="display: flex; color: #fdfdfd; background: #409eff;font-size: 12px;padding: 0px 5px">添加</el-button>
                      </template>
                    </el-upload>
                  </template>
                </el-input>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="注册时间">
              <el-input readonly
                        v-model="userForm.regTime"
                        style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="简介">
              <el-input v-model="userForm.profile"
                        type="textarea"
                        :rows="3"
                        style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="small" @click="show = false"> 取消 </el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleSaveInformation"> 保存 </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog title="修改密码"
             width="30%"
             v-model="show1"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div style="width: 100%;height: 150px">
      <el-form label-width="65px"
               label-position="left"
               size="small"
               ref="pwdForm"
               :model="pwdForm"
               :rules="pwdRules">
        <el-row>
          <el-col :span="24">
            <el-form-item label="旧密码" prop="oldpassword">
              <el-input  type="password"
                         v-model="pwdForm.oldpassword"
                         style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="新密码" prop="newpassword">
              <el-input  type="password"
                         v-model="pwdForm.newpassword"
                         style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="确认密码" prop="repassword">
              <el-input  type="password"
                         v-model="pwdForm.repassword"
                         style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="small" @click="show1 = false"> 取消 </el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleUpdatePassword"> 更改 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import navCanvas from "@/views/home/nav/navCanvas";
import store from "store";
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "mainBody",
  data () {
    const checkPwd = (rule, value, callback) => {
      if (value !== this.pwdForm.newpassword) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }
    return {
      userForm: {
        id: "",
        username: "",
        password: "",
        phone: "",    // 手机号
        email: "",    // 邮箱
        avatar: "",  // 头像存储路径
        regTime: "",    // 注册时间
        profile: ""  // 简介
      },
      userRules: {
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
        email: [
          {
            pattern: /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+$/,
            message: '请输入正确的邮箱',
            trigger: 'blur'
          }
        ]
      },
      pwdForm: {
        oldpassword: "",
        newpassword: "",
        repassword: ""
      },
      pwdRules: {
        oldpassword: [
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
        newpassword: [
          // 非空
          {
            required: true,
            message: '请输入新密码',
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
        ]
      },

      headers: {},
      show: false,
      show1: false,
      loading: false,
    }
  },
  components: {
    navCanvas
  },
  mounted() {
    this.initUser();
    this.headers = {
      token: store.get('token')
    }
  },
  computed: {
    tuiMingxiu() {
      let phone = this.userForm.phone;
      if (!phone) return '';
      return `${phone.slice(0, 6)}****${phone.slice(-4)}`;
    }
  },
  methods: {
    initUser () {
      let username = store.get('username');
      const params = {
        username: username,
      }
      httpRequest({
        url: '/getUserInfo',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        this.userForm = {
                      ...{
                           username: username,
                           password: ""
                      },
                      ...data
                    };
      }).catch(err => {
        console.log(err);
      });
    },
    handleChange (nav) {
      this.$router.push({ path: nav.path })
    },
    handleInformation() {
      this.show = true;
    },
    onProgress () {
      this.loading = true;
    },
    onSuccess ( res ) {
      const url = res.link;
      if (url == "nofile") {
        this.loading = false;
        this.$message.error('上传头像失败!')
      } else {
        this.userForm.avatar = url;
        this.loading = false;
      }
    },
    onError (err) {
      console.log(err);
      this.loading = false;
      this.$message.error('上传头像失败!');
    },
    handleSaveInformation () {
      this.$refs.userForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        let user = {
          username: this.userForm.username,
          email: this.userForm.email,    // 邮箱
          avatar: this.userForm.avatar,  // 头像存储路径
          profile: this.userForm.profile  // 简介
        }
        httpRequest({
          url: '/updateUserInfo',
          method: 'post',
          headers: { "Content-Type":"application/json" },
          data: user
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            this.loading = false;
            this.show = false;
          } else {
            this.loading = false;
            this.$message.error('更新信息失败!');
          }
        }).catch(err => {
          console.log(err);
          this.loading = false;
          this.$message.error('更新信息失败!');
        });
      })
    },
    handlePassword () {
      this.show1 = true;
    },
    handleUpdatePassword () {
      this.$refs.pwdForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        const params = {
          id: this.userForm.id,
          oldpassword: this.pwdForm.oldpassword,
          newpassword: this.pwdForm.newpassword
        }
        httpRequest({
          url: '/updatePassword',
          method: 'post',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            this.loading = false;
            this.show1 = false;
          } else {
            this.loading = false;
            this.$message.error('更改密码失败!');
          }
        }).catch(err => {
          console.log(err);
          this.loading = false;
          this.$message.error('更改密码失败!');
        });
      })
    },
    handleLogout() {
      httpRequest({
        url: '/tologout',
        method: 'get'
      }).then(res => {
        const data = res.data;
        let { result } = data;
        if(result == "OK") {
          console.log("登出成功");
        }
        store.set('isAuthenticated', false);
        store.set('token', "");
        this.$router.push({ path: '/login' });
      }).catch(err => {
        store.set('isAuthenticated', false);
        store.set('token', "");
        this.$router.push({ path: '/login' });
        console.log(err);
      });
    }
  }
}
</script>

<style lang="scss" scoped>
.client {
  height: 100%;
  overflow:hidden;
  .header {
    position: relative;
    .title {
      position: absolute;
      top: 60px;
      left: 20px;
      font-size: 50px;
      font-style: oblique;
      color: #409EFF;
      font-weight: bold;
      line-height: 35px;
    }
    .user {
      position: absolute;
      top: 10px;
      right: 10px;
      font-size: 15px;
      font-style: normal;
      color: #409EFF;
      font-weight: bold;
      line-height: 30px;
      display: flex;
    }
  }
  .main {
    width: 100%;
    height: calc(100% - 200px);
  }
}
.divider {
  margin-top: -10px;
}
.dialog-footer {
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: center;
  align-items: center;
}
</style>