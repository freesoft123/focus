<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="mediaList"
                class="mediaTable"
                ref="mediaTable"
                height="100%"
                highlight-current-row>
        <el-table-column label="名称" prop="name" show-overflow-tooltip />
        <el-table-column label="类型" prop="type" width="120" />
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
                      :action="'/addmedia/?folder=media'"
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
                <div style="padding: 1px;">
                  <el-input v-model="search" size="small" placeholder="输入要查询的媒体名称" >
                    <template #append>
                      <el-button type="primary" size="small" plain style="background-color: #409EFF;color: #ffffff" @click="handleMediaSearch">确定</el-button>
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
    <div class="preview">
      <img :src="path" alt="该图像不能正常预览"  v-if="type.includes('image')" />
      <video v-else-if="type.includes('video')" controls autoplay loop>
        <source :src="path" :type="type">
        预览不支持该类型的视频
      </video>
      <audio v-else-if="type.includes('audio')" controls autoplay loop>
        <source :src="path" :type="type">
        预览不支持该类型的音频
      </audio>
      <span v-else style="width: 100%;height: 90%;color: #ffffff">预览不支持该类型的媒体资源</span>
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
        <el-button size="small" @click="show1 = false">取消</el-button>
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
import store from "store";
export default {
  name: "pageMedia",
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
      loading: false,
      show: false,
      search: "",
      mediaList: [],
      headers: {},
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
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
        type: '',
        search: this.search,
        current: this.page.curPage,
        size: this.page.pageSize
      }
      httpRequest({
        url: '/media/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.page.itemTotal = data.total;
          this.mediaList = [];
        } else {
          this.page.itemTotal = data.total;
          this.mediaList = data.records;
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
        this.$message.error('添加媒体失败!')
      }
    },
    onError (err) {
      console.log(err);
      this.loading = false;
      this.$message.error('添加媒体失败!');
    },
    handleMediaSearch() {
      this.init()
    },
    handlePreView(index, row) {
      this.title = row.name;
      this.path = row.path;
      this.type = row.type;
      this.show = true;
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
                url: '/media/delete',
                method: 'delete',
                params: {
                  ID: this.row.id
                }
              }).then(() => {
                this.init();
              }).catch(err => {
                console.log(err);
                this.$message.error('删除媒体失败!')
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
.mediaTable {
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
  img {
    width: 100%;
    height: 90%;
  }
  audio {
    width: 100%;
    height: 90%;
  }
  video {
    width: 100%;
    height: 90%;
  }
}
audio {
  width:100%;
}
</style>