<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="dataSourceList"
                class="dataSourceTable"
                ref="dataSourceTable"
                height="100%"
                highlight-current-row>
        <el-table-column label="数据源名称" prop="name" show-overflow-tooltip />
        <el-table-column label="数据源类型" prop="type" />
        <el-table-column label="数据源驱动" prop="driver" show-overflow-tooltip />
        <el-table-column label="数据源地址" prop="url" show-overflow-tooltip />
        <el-table-column label="用户名" prop="username" show-overflow-tooltip />
        <el-table-column label="密码" prop="password" show-overflow-tooltip />
        <el-table-column align="right" width="300px">
          <template #header>
            <el-row>
              <el-col :span="6">
                <div style="padding: 1px">
                  <el-button size="small" type="primary" style="float:left" @click="handleAdd">
                    添加
                  </el-button>
                </div>
              </el-col>
              <el-col :span="18">
                <div style="padding: 1px">
                  <el-input v-model="search" size="small"  placeholder="输入要查询的数据库名称" >
                    <template #append>
                      <el-button type="primary"  size="small" plain style="background-color: #409EFF;color: #ffffff" @click="handleSearch">确定</el-button>
                    </template>
                  </el-input>
                </div>
              </el-col>
            </el-row>
          </template>
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.$index, scope.row)">
              编辑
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
  <el-dialog :title="title"
             width="50%"
             v-model="show"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <el-form label-width="90px"
             label-position="left"
             size="small"
             ref="dbForm"
             :model="dbForm"
             :rules="dbRules"
             style="margin: -10px;">
      <el-form-item label="数据源名称:" prop="name">
        <el-input v-model="dbForm.name"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="数据源类型:" prop="type">
        <el-input v-model="dbForm.type"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="数据源驱动:" prop="driver">
        <el-input v-model="dbForm.driver"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="数据源地址:" prop="url">
        <el-input v-model="dbForm.url"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="用户名:" prop="username">
        <el-input v-model="dbForm.username"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="密码:" prop="password">
        <el-input v-model="dbForm.password"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="small" @click="show = false"> 取消 </el-button>
        <el-button size="small"
                   type="primary"
                   @click="handleSubmit"> 确定 </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog title="该操作需要管理员密码"
             width="30%"
             v-model="show1"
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
        <el-button size="small" @click="show1 = false"> 取消 </el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleConfirm"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "pageDataSource",
  data () {
    return {
      dbForm: {
        id: 0,
        name: "",
        type: "",
        driver: "",
        url: "",
        username: "",
        password: "",
      },
      dbRules: {
        name: [
          // 非空
          {
            required: true,
            message: '请输入数据源名称',
            trigger: 'blur'
          }
        ],
        type: [
          // 非空
          {
            required: true,
            message: '请输入数据源类型',
            trigger: 'blur'
          }
        ],
        driver: [
          // 非空
          {
            required: true,
            message: '请输入数据源驱动',
            trigger: 'blur'
          }
        ],
        url: [
          // 非空
          {
            required: true,
            message: '请输入数据源地址',
            trigger: 'blur'
          }
        ],
        username: [
          // 非空
          {
            required: true,
            message: '请输入用户名',
            trigger: 'blur'
          }
        ],
        password: [
          // 非空
          {
            required: true,
            message: '请输入密码',
            trigger: 'blur'
          }
        ]
      },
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

      title: "",
      show: false,
      search: "",
      dataSourceList: [],
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
      },
      loading: false,
      operate: "",
      show1: false,
      row: {},
    }
  },
  created() {
    this.init();
  },
  mounted() {
    this.$nextTick(() => {
      if(this.$refs.dataSourceTable && this.$refs.dataSourceTable.doLayout) {
        this.$refs.dataSourceTable.doLayout()
      }
    });
  },
  computed: {
  },
  methods:{
    init() {
      const params = {
        search: this.search,
        current: this.page.curPage,
        size: this.page.pageSize
      }
      httpRequest({
        url: '/getDbInfoByPage',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        this.page.itemTotal = data.total;
        this.dataSourceList = data.records;
      }).catch(err => {
        console.log(err);
      });
    },
    handleSearch() {
      this.init()
    },
    handleAdd() {
      this.title = "添加数据源";
      this.dbForm.id = 0;
      this.dbForm.name = "";
      this.dbForm.type = "";
      this.dbForm.driver = "";
      this.dbForm.url = "";
      this.dbForm.username = "";
      this.dbForm.password = "";
      this.show = true;
    },
    handleEdit(index, row) {
      this.title = "编辑数据源";
      this.dbForm.id = row.id;
      this.dbForm.name = row.name;
      this.dbForm.type = row.type;
      this.dbForm.driver = row.driver;
      this.dbForm.url = row.url;
      this.dbForm.username = row.username;
      this.dbForm.password = row.password;
      this.show = true;
    },
    handleSubmit() {
      if(this.title == "编辑数据源") {
        this.$refs.dbForm.validate(async valid => {
          if (!valid) return;
          let formData = {
            id: this.dbForm.id,
            name: this.dbForm.name,
            type: this.dbForm.type,
            driver: this.dbForm.driver,
            url: this.dbForm.url,
            username: this.dbForm.username,
            password: this.dbForm.password
          }
          httpRequest({
            url: '/dbinfo/update',
            method: 'post',
            headers: { "Content-Type":"application/json" },
            data: formData
          }).then(() => {
            this.search = "";
            this.init();
            this.show = false;
          }).catch(err => {
            console.log(err);
            this.$message.error('更新数据源失败!请检查网络及数据库名称是否重复!')
          })
        });
      } else if(this.title == "添加数据源") {
        this.$refs.dbForm.validate(async valid => {
          if (!valid) return;
          let formData = {
            id: 0,
            name: this.dbForm.name,
            type: this.dbForm.type,
            driver: this.dbForm.driver,
            url: this.dbForm.url,
            username: this.dbForm.username,
            password: this.dbForm.password
          }
          httpRequest({
            url: '/dbinfo/add',
            method: 'post',
            headers: { "Content-Type":"application/json" },
            data: formData
          }).then(() => {
            this.search = "";
            this.init();
            this.show = false;
          }).catch(err => {
            console.log(err);
            this.$message.error('添加数据源失败!请检查网络及数据库名称是否重复!')
          })
        });
      }
    },
    handleDelete(index, row) {
      this.show1 = true;
      this.operate = "delete";
      this.row = row;
      /*
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(()=>{
        httpRequest({
          url: '/dbinfo/delete',
          method: 'delete',
          params: {
            ID: row.id
          }
        }).then(() => {
          this.search = "";
          this.init();
        }).catch(err => {
          console.log(err);
          this.$message.error('删除数据源失败!')
        });
      });*/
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
            this.show1 = false;
            if (this.operate == "delete") {
              httpRequest({
                url: '/dbinfo/delete',
                method: 'delete',
                params: {
                  ID: this.row.id
                }
              }).then(() => {
                this.init();
              }).catch(err => {
                console.log(err);
                this.$message.error('删除数据源失败!')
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
.dataSourceTable {
  color: #ffffff;
  background-color: transparent !important;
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