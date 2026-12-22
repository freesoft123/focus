<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="mapList"
                class="mapTable"
                ref="mapTable"
                height="100%"
                highlight-current-row>
        <el-table-column label="名称" prop="name" show-overflow-tooltip />
        <el-table-column label="类型" prop="type" width="200" />
        <el-table-column label="大小" prop="size" width="120" />
        <el-table-column label="路径" prop="path" show-overflow-tooltip />
        <el-table-column label="上传时间" prop="uploadTime" />
        <el-table-column align="right" width="300px">
          <template #header>
            <el-row>
              <el-col :span="6">
                <div style="padding: 1px">
                  <el-upload
                      style="float:left"
                      :on-success="onSuccess"
                      :on-progress="onProgress"
                      :on-error="onError"
                      :show-file-list="false"
                      :action="'/addmap/?folder=map'"
                      :headers="headers"
                      multiple>
                    <template #trigger>
                      <el-button size="small"
                                 :loading="loading"
                                 type="primary">添加</el-button>
                    </template>
                  </el-upload>
                </div>
              </el-col>
              <el-col :span="18">
                <div style="padding: 1px">
                  <el-input v-model="search" size="small"  placeholder="输入要查询的地图名称" >
                    <template #append>
                      <el-button type="primary"  size="small" plain style="background-color: #409EFF;color: #ffffff" @click="handleMediaSearch">确定</el-button>
                    </template>
                  </el-input>
                </div>
              </el-col>
            </el-row>
          </template>
          <template #default="scope">
            <el-button size="small" @click="handlePreView(scope.$index, scope.row)">
              预览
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
    <div class="preview" ref="preview">
    </div>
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
import store from "store";
import { markRaw } from 'vue';
export default {
  name: "pageMap",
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

      title: "预览",
      type: "",
      path: "",
      dataMap: {},
      loading: false,
      show: false,
      search: "",
      mapList: [],
      headers: {},
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
      },
      myChart: {},
      option: {
        animation: false,
        geo: {
            map: 'map',
            show: true,
            roam: true,
            layoutCenter: ['50%', '50%'],
            layoutSize: '100%',
            selectedMode: 'single'
        },
        series: [{}]
      },

      operate: "",
      show1: false,
      row: {},
    }
  },
  components: {
  },
  created() {
    this.init();
  },
  mounted() {
    this.headers = {
      token: store.get('token')
    }
  },
  methods:{
    init() {
      const params = {
        search: this.search,
        current: this.page.curPage,
        size: this.page.pageSize
      }
      httpRequest({
        url: '/map/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.page.itemTotal = data.total;
          this.mapList = [];
        } else {
          this.page.itemTotal = data.total;
          this.mapList = data.records;
        }
      }).catch(err => {
        console.log(err);
      });
    },
    onProgress () {
      this.loading = true;
    },
    onSuccess ( res ) {
      const result = res.result;
      if (result == "OK") {
        this.init();
        this.loading = false;
      } else {
        this.loading = false;
        this.$message.error('添加地图失败!请检查地图名称是否重复!')
      }
    },
    onError (err) {
      console.log(err);
      this.loading = false;
      this.$message.error('添加地图失败!请检查网络!');
    },
    handleMediaSearch() {
      this.init()
    },
    handlePreView(index, row) {
      let _this = this;
      this.title = row.name;
      httpRequest({
        url: row.path,
        method: 'get',
      }).then(res => {
        this.dataMap = res.data;
        this.show = true;
        this.$nextTick(() => {
          _this.myChart =markRaw(_this.$echarts.init(_this.$refs.preview,""));
          _this.$echarts.registerMap('map', _this.dataMap);
          _this.myChart.setOption(_this.option);
        })
      }).catch(err => {
        console.log(err);
      });
    },
    handleDelete(index, row) {
      this.show1 = true;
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
            this.show1 = false;
            if (this.operate == "delete") {
              httpRequest({
                url: '/map/delete',
                method: 'delete',
                params: {
                  ID: this.row.id
                }
              }).then(() => {
                this.init();
              }).catch(err => {
                console.log(err);
                this.$message.error('删除地图失败!')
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
  },
  beforeUnmount () {
    this.myChart && this.myChart.dispose();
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
.mapTable {
  color: #ffffff;
  background-color: transparent !important;
}
.divider {
  margin-top: -10px;
}
.preview {
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 500px;
}
</style>