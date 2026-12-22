<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="userList"
                class="userTable"
                ref="userTable"
                height="100%"
                highlight-current-row>
        <el-table-column label="用户名" prop="username" show-overflow-tooltip />
        <el-table-column label="手机号" prop="phone" />
        <el-table-column label="邮箱" prop="email" show-overflow-tooltip />
        <el-table-column label="用户状态" prop="status" width="120">
          <template #default="scope">
            <div style="display: flex; align-items: center;" :class="{'is-active':scope.row.status}">
              <span class="dot"></span>
              <span style="margin-left: 5px;">
           {{statusFormat(scope.row.status)}}
          </span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="注册时间" prop="regTime" />
        <el-table-column label="最近一次登录时间" prop="loginTime" />
        <el-table-column label="简介" prop="profile" width="200" show-overflow-tooltip />
        <el-table-column align="right" width="300px">
          <template #header>
            <el-row>
              <el-col :span="6"></el-col>
              <el-col :span="18">
                <div style="padding: 1px">
                  <el-input v-model="search" size="small"  placeholder="输入要查询的用户名称" >
                    <template #append>
                      <el-button type="primary"  size="small" plain style="background-color: #409EFF;color: #ffffff" @click="handleUserSearch">确定</el-button>
                    </template>
                  </el-input>
                </div>
              </el-col>
            </el-row>
          </template>
          <template #default="scope">
            <el-button size="small" @click="handleStatus(scope.$index, scope.row)">
              {{scope.row.status ==1 ? "禁用":"恢复"}}
            </el-button>
            <el-button
                size="small"
                type="danger"
                @click="handleDelete(scope.$index, scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-main>
    <el-footer class="content__footer">
      <el-pagination v-if="page.itemTotal>0"
                     layout="total, sizes, prev, pager, next, jumper"
                     background
                     size="small"
                     @size-change="handleSizeChange"
                     @current-change="handleCurrentChange"
                     :page-size="page.pageSize"
                     :current-page="page.curPage"
                     :total="page.itemTotal">
      </el-pagination>
    </el-footer>
  </el-container>
  <el-dialog title="该操作需要管理员密码"
             width="30%"
             v-model="show"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div style="width: 100%;height: 50px;">
      <el-form size="small"
               ref="pwdForm"
               :model="pwdForm"
               :rules="pwdRules"
               style="margin: -10px;">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="password">
              <el-input  type="password"
                         v-model="pwdForm.password"
                         placeholder="请输入管理员密码"
                         size="small"
                         style="width: calc(100% - 10px);">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="small" @click="show = false">取消</el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleConfirm">确认</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "pageUser",
  data () {
    return {
      pwdForm: {
        password: "",
      },
      pwdRules: {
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

      loading: false,
      show: false,
      search: "",
      userList: [],
      operate: "",
      row: {},
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
      }
    }
  },
  components: {
  },
  created() {
    this.init();
  },
  methods:{
    init() {
      const params = {
        search: this.search,
        current: this.page.curPage,
        size: this.page.pageSize
      }
      httpRequest({
        url: '/user/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.page.itemTotal = data.total;
          this.userList = [];
        } else {
          this.page.itemTotal = data.total;
          this.userList = data.records;
        }
      }).catch(err => {
        console.log(err);
      });
    },
    statusFormat(status){
      if (status == 0) {
        return "禁用"
      } else {
        return "正常"
      }
    },
    handleUserSearch() {
      this.init()
    },
    handleStatus(index, row) {
      this.show = true;
      this.operate = "status";
      this.row = row;
    },
    handleDelete(index, row) {
      this.show = true;
      this.operate = "delete";
      this.row = row;
    },
    handleConfirm () {
      this.$refs.pwdForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        const params = {
          id: 1,
          password: this.pwdForm.password
        }
        httpRequest({
          url: '/confirmPassword',
          method: 'post',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            this.loading = false;
            this.pwdForm.password = "";
            this.show = false;
            if (this.operate == "status") {
              let status;
              if (this.row.status == 0) {
                status = 1;
              } else {
                status = 0;
              }
              const params = {
                id: this.row.id,
                status: status,
              }
              httpRequest({
                url: '/user/updateStatus',
                method: 'post',
                params: params
              }).then(res => {
                const data = res.data;
                let { result } = data;
                if (result == "OK") {
                  this.init();
                } else {
                  this.$message.error('更改状态失败!');
                }
              }).catch(err => {
                console.log(err);
                this.$message.error('更改状态失败!')
              });
            } else if (this.operate == "delete") {
              const params = {
                ID: this.row.id
              }
              httpRequest({
                url: '/user/delete',
                method: 'delete',
                params: params
              }).then(() => {
                this.init();
              }).catch(err => {
                console.log(err);
                this.$message.error('删除用户失败!')
              });
            }
          } else {
            this.loading = false;
            this.$message.error('密码验证失败!');
          }
        }).catch(err => {
          console.log(err);
          this.loading = false;
          this.$message.error('密码验证失败!');
        });
      });
    },
    handleCurrentChange (val) {
      this.page.curPage = val;
      this.init();
    },
    handleSizeChange (val) {
      this.page.pageSize = val;
      this.init();
    },
  }
}
</script>

<style lang="scss" scoped>
.content {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  padding: 0px;
}
.content__footer {
  padding-right: 50px;
  margin-bottom: 10px;
  width: 100%;
  height:50px !important;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: justify;
  -ms-flex-pack: justify;
  justify-content:flex-end;
  align-items: center;
}
.userTable {
  color: #ffffff;
  background-color: transparent !important;
}
.divider {
  margin-top: -10px;
}
.dot {
  margin-right: 5px;
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #F56C6C;
}
.is-active .dot {
  background-color: #67C23A;
}
.dialog-footer {
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: center;
  align-items: center;
}
</style>