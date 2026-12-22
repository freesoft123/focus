<template>
  <el-container style="height: 100%;">
    <el-main class="content">
      <el-table :data="filterCategoryList" class="categoryTable" ref="categoryTable" height="100%"
                highlight-current-row

      >
        <el-table-column label="名称" prop="name" />
        <el-table-column label="类别" prop="category" />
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
                  <el-input v-model="search" size="small" style="float:left" placeholder="输入要查询的类别名称">
                    <template #suffix>
                      <i class="iconFamily icon-search" />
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
    <el-form label-width="65px"
             label-position="left"
             size="small"
             ref="ctyForm"
             :model="ctyForm"
             :rules="ctyRules"
             style="margin: -10px;">
      <el-form-item label="名称:" prop="name">
        <el-input v-model="ctyForm.name"
                  style="width: calc(100% - 10px);">
        </el-input>
      </el-form-item>
      <el-form-item label="类别:" prop="category">
        <el-input v-model="ctyForm.category"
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
import { deepClone } from '@/assets/js/utils/utils';
export default {
  name: "pageCategory",
  data () {
    return {
      ctyForm: {
        id: 0,
        name: "",
        category: "",
        oldCategory: "",
      },
      ctyRules: {
        name: [
          // 非空
          {
            required: true,
            message: '请输入大屏名字',
            trigger: 'blur'
          }
        ],
        category: [
          // 非空
          {
            required: true,
            message: '请输入大屏类别',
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
      categoryList: [],
      compareList:[],
      loading: false,
      show1: false,
      operate: "",
      row: {},
    }
  },
  created() {
    this.init();
  },
  computed: {
    filterCategoryList() {
      if(this.search.length > 0) {
        return this.categoryList.filter(
            (data) => data.name.toLowerCase().includes(this.search.toLowerCase())
        );
      } else {
        return this.categoryList
      }
    }
  },
  methods:{
    init() {
      httpRequest({
        url: '/category/list',
        method: 'get'
      }).then(res => {
        const data = res.data;
        this.categoryList = data.categoryList;
        this.search = "";
      }).catch(err => {
        console.log(err);
      });
    },
    handleAdd() {
      this.title = "添加类别";
      this.ctyForm.id = 0;
      this.ctyForm.name = "";
      this.ctyForm.category = "";
      this.show = true;
    },
    handleEdit(index, row) {
      this.title = "编辑类别";
      this.ctyForm.id = row.id;
      this.ctyForm.name = row.name;
      this.ctyForm.category = row.category;
      this.ctyForm.oldCategory = row.category;
      this.compareList = deepClone(this.categoryList);
      this.compareList.splice(index,1);
      this.show = true;
    },
    handleSubmit() {
      if(this.title == "编辑类别") {
        this.$refs.ctyForm.validate(async valid => {
          if (!valid) return;
          let num = 0;
          for (let categoryItem of this.compareList) {
            if(categoryItem.category == this.ctyForm.category) {
              alert('已有相同的类别！')
              num++;
              break
            }
          }
          if(num == 0) {
            let formParams = {
              oldCategory: this.ctyForm.oldCategory,
            }
            let formData = {
              id: this.ctyForm.id,
              name: this.ctyForm.name,
              category: this.ctyForm.category.toLowerCase(),
            }
            httpRequest({
              url: '/category/update',
              method: 'post',
              headers: { "Content-Type":"application/json" },
              data: formData,
              params: formParams
            }).then(res => {
              const data = res.data;
              this.categoryList = data.categoryList;
              this.search = "";
              this.show = false;
            }).catch(err => {
              console.log(err);
              this.$message.error('更新类别失败!')
            })
          }
        });
      } else if(this.title == "添加类别") {
        this.$refs.ctyForm.validate(async valid => {
          if (!valid) return;
          let num = 0;
          for (let categoryItem of this.categoryList) {
            if(categoryItem.category == this.ctyForm.category) {
              alert('已有相同的类别！')
              num++;
              break
            }
          }
          if(num ==0) {
            let formData = {
              id: 0,
              name: this.ctyForm.name,
              category: this.ctyForm.category.toLowerCase(),
            }
            httpRequest({
              url: '/category/add',
              method: 'post',
              headers: { "Content-Type":"application/json" },
              data: formData
            }).then(res => {
              const data = res.data;
              this.categoryList = data.categoryList;
              this.show = false;
            }).catch(err => {
              console.log(err);
              this.$message.error('添加类别失败!')
            })
          }
        });
      }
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
                url: '/category/delete',
                method: 'delete',
                params: {
                  categoryID: this.row.id,
                  category: this.row.category
                }
              }).then(res => {
                const data = res.data;
                this.categoryList = data.categoryList;
                this.search = "";
              }).catch(err => {
                console.log(err);
                this.$message.error('删除类别失败!')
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
.categoryTable {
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