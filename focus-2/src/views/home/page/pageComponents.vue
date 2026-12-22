<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="comList"
                class="comTable"
                ref="comTable"
                height="100%"
                highlight-current-row>
        <el-table-column label="名称" prop="name" show-overflow-tooltip />
        <el-table-column label="类型" prop="type" width="200" />
        <el-table-column label="大小" prop="size" width="120" />
        <el-table-column label="路径" prop="path" show-overflow-tooltip />
        <el-table-column label="添加时间" prop="uploadTime" />
        <el-table-column align="right" width="300px">
          <template #header>
            <el-row>
              <el-col :span="6">
                <div style="padding: 1px">
                  <el-button size="small" style="float:left"
                             type="primary" @click="handleAdd">添加</el-button>
                </div>
              </el-col>
              <el-col :span="18">
                <div style="padding: 1px">
                  <el-input v-model="search" size="small"  placeholder="输入要查询的组件名称" >
                    <template #append>
                      <el-button type="primary"  size="small" plain style="background-color: #409EFF;color: #ffffff" @click="handleComponentSearch">确定</el-button>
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
    <div style="width: 100%;height: 460px">
      <el-form label-width="50px"
               label-position="left"
               size="small"
               ref="comForm"
               :model="comForm"
               :rules="comRules"
               style="margin-left: -10px">
            <el-form-item label="名称" prop="name">
              <el-input v-model="comForm.name"
                        style="width: calc(100% - 6px);">
              </el-input>
            </el-form-item>
            <el-form-item label="数据">
              <monaco-editor v-model="comForm.comData"
                             :options="monacoOption"
                             :height="390"
                             @editorDidMount="handleEditorDidMount"
                             @update:modelValue="handleUpdateModelValue"
                             >
              </monaco-editor>
            </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="monaco-btn">
        <el-button size="small"
                   :type="editorCanUndo ? 'primary': 'Info'"
                   @click="handleUndo">&nbsp;&nbsp;撤销&nbsp;&nbsp;</el-button>
        <el-button size="small"
                   :type="editorCanRedo ? 'primary': 'Info'"
                   @click="handleRedo">&nbsp;&nbsp;重做&nbsp;&nbsp;</el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   style="margin-right: 12px;"
                   @click="handleSave">&nbsp;&nbsp;保存&nbsp;&nbsp;</el-button>
        <el-button size="small"
                   type="primary"
                   style="margin-left: auto;margin-right: 10px"
                   @click="show = false">&nbsp;&nbsp;取消&nbsp;&nbsp;</el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog :title="title"
             width="50%"
             v-model="preShow"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div class="preview">
      <div class="premask"></div>
      <component :is="remote" v-if="remote" style="max-width: 98%;max-height: 98%"/>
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
import MonacoEditor from '@dangojs/vue3-monaco';
import { markRaw } from 'vue';
import * as Vue from 'vue';
import { defineAsyncComponent } from 'vue'
import { loadModule } from 'vue3-sfc-loader/dist/vue3-sfc-loader.js';
let monacoInstance;
export default {
  name: "pageComponents",
  data () {
    return {
      comForm: {
        id: "",
        name: "",
        comData: ""
      },
      comRules: {
        name: [
          // 非空
          {
            required: true,
            message: '请输入组件名称',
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

      title: "预览",
      id: "",
      type: "",
      path: "",
      loading: false,
      show: false,
      preShow: false,
      remote: null,
      search: "",
      comList: [],
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
      },
      //编辑器配置
      monacoOption: {
        theme: 'vs-dark',
        readOnly: false,
        minimap: {
          enabled: false,
        },
        fontSize: 13,
        fullScreen: true,
        automaticLayout: true, // 自动布局
        foldingStrategy: 'indentation', // 代码可分小段折叠
        autoClosingBrackets: 'always',
        folding: true,
      },
      editorCanUndo: false,
      editorCanRedo: false,
      operate: "",
      show1: false,
      row: {},
    }
  },
  components: { MonacoEditor },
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
        url: '/com/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.page.itemTotal = data.total;
          this.comList = [];
        } else {
          this.page.itemTotal = data.total;
          this.comList = data.records;
        }
      }).catch(err => {
        console.log(err);
      });
    },
    handleComponentSearch() {
      this.init()
    },
    handleEditorDidMount(editorInstance) {
      monacoInstance = editorInstance;
    },
    handleUpdateModelValue() {
      this.editorCanUndo = monacoInstance.getModel().canUndo();
      this.editorCanRedo = monacoInstance.getModel().canRedo();
    },
    handleUndo () {
      if (this.editorCanUndo) {
        monacoInstance.getModel().undo();
      }
    },
    handleRedo () {
      if (this.editorCanRedo) {
        monacoInstance.getModel().redo();
      }
    },
    handleAdd() {
      this.title = "添加";
      this.comForm.name = "Untitled";
      this.comForm.comData = "";
      this.editorCanUndo = false;
      this.editorCanRedo = false;
      this.show = true;
    },
    handleEdit(index, row) {
      this.title = "编辑";
      this.comForm.id = row.id;
      httpRequest({
        url: row.path,
        method: 'get',
      }).then(res => {
        this.comForm.comData = res.data;
        this.comForm.name = row.name;
        this.editorCanUndo = false;
        this.editorCanRedo = false;
        this.show = true;
      }).catch(err => {
        console.log(err);
      });
    },
    handleSave() {
      this.loading = true;
      let editedValue = monacoInstance.getValue();
      this.$refs.comForm.validate(async valid => {
        if (!valid) return;
        let fileName = this.comForm.name + ".vue"
        const file = new File([editedValue], fileName, { type: 'application/x-javascript' });
        var formData = new FormData();
        if(this.title =="添加") {
          this.loading = true;
          formData.append('file', file);
          formData.append('folder', "component");
          httpRequest({
            method: 'post',
            url: '/com/add',
            headers: { "Content-Type": "multipart/form-data" },
            data:formData
          }).then(res => {
            let data = res.data;
            let { result } = data;
            if (result == "OK") {
              this.init();
              this.$message.success('添加成功!');
              this.loading = false;
              this.show = false;
            } else {
              this.loading = false;
              this.$message.error('添加组件失败!请检查组件名称是否重复!')
            }
          }).catch(err => {
            console.log(err);
            this.loading = false;
            this.$message.error('添加组件失败!请检查网络!');
          })
        } else if (this.title == "编辑") {
          this.loading = true;
          formData.append('id', this.comForm.id);
          formData.append('file', file);
          formData.append('folder', "component");
          httpRequest({
            method: 'post',
            url: '/com/update',
            headers: { "Content-Type": "multipart/form-data" },
            data:formData
          }).then(res => {
            let data = res.data;
            let { result } = data;
            if (result == "OK") {
              this.init();
              this.$message.success('保存成功!');
              this.loading = false;
              this.show = false;
            } else {
              this.loading = false;
              this.$message.error('更新组件失败!请检查组件名称是否重复!')
            }
          }).catch(err => {
            console.log(err);
            this.loading = false;
            this.$message.error('更新组件失败!请检查网络!');
          })
        }
      });
    },
    handlePreView(index, row) {
      this.title = row.name;
      this.preShow = true;
      this.load(row.path);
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
                url: '/com/delete',
                method: 'delete',
                params: {
                  ID: this.row.id
                }
              }).then(() => {
                this.init();
              }).catch(err => {
                console.log(err);
                this.$message.error('删除组件失败!')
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
    // 加载
    async load (url) {
      const com = defineAsyncComponent(() => loadModule(url, {
        moduleCache: {
          vue: Vue
        },
        async getFile(url) {
          const res = await fetch(url);
          if ( !res.ok )
            throw Object.assign(new Error(res.statusText + ' ' + url), { res });
          return  Promise.resolve(res.text());
        },
        addStyle(textContent) {
          const style = Object.assign(document.createElement('style'), { textContent });
          const ref = document.head.getElementsByTagName('style')[0] || null;
          document.head.insertBefore(style, ref);
        },
      }));
      this.remote = markRaw(com);
    }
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
.comTable {
  color: #ffffff;
  background-color: transparent !important;
}
.divider {
  margin-top: -10px;
}
.preview {
  height: 390px;
  width: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: -webkit-flex;
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  overflow: hidden;
  background-color: #36373b;
}
.premask {
  position: absolute;
  height: 390px;
  width: 100%;
  background: transparent;
  z-index: 100;
}
.monaco-btn {
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  justify-content: start;
  align-items: center;
  margin-top: -30px;
  margin-left: 50px;
}
.dialog-footer {
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: center;
  align-items: center;
}
</style>