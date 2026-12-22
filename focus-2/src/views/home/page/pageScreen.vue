<template>
  <el-container class="screen">
    <el-aside width="180px">
      <ul class="menu">
        <li v-for="(item,index) in categoryList"
            :index="index"
            :key="item.id"
            :class="{'is-active':item.category===activeCategory}"
            @click.self="handleSelectCategory(item.category)">
          <span class="categoryItem" @click="handleSelectCategory(item.category)">
            <i class="iconFamily icon-screens" />
            {{ item.name }}
          </span>
          <div class="showable">
            <el-dropdown trigger="click" placement="bottom-end">
              <span class="el-icon--more">
                <i class="iconFamily icon-more" />
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="handleEditCategory(index, item)">编辑</el-dropdown-item>
                  <el-dropdown-item @click="handleDeleteCategory(index, item)">删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </li>
      </ul>
      <div class="hoverable">
        <span class="add" @click="handleAddCategory">
          <i class="iconFamily icon-plus" />
          &nbsp;添加类别
        </span>
      </div>
    </el-aside>
    <el-container>
      <el-header class="content__header">
        <div class="content__add"
             @click="handleBuild">
          <!--img src="../../../assets/img/new-project.png" alt=""-->
          <p>开始设计</p>
        </div>
        <div class="content__search">
          <el-input v-model="search" placeholder="请输入需要查询的大屏名称">
            <template #append>
              <el-button type="primary" plain style="background-color: #409EFF;color: #ffffff" @click="handleScreenSearch">确定</el-button>
            </template>
          </el-input>
        </div>
      </el-header>
      <el-main class="content">
        <div class="content__empty">
          <el-empty description="无数据" v-if="isEmpty" />
        </div>
        <div class="content__box">
          <div class="content__item"
               v-for="(item,index) in screenList"
               :key="index"
               @mouseover="item._display=true"
               @mouseout="item._display=false">
            <div class="content__info">
              <img v-if="item.backgroundUrl"
                   :src="item.backgroundUrl"
                   alt="" />
              <div class="content__menu"
                   v-show="item._display">
                <div class="content__right">
                  <el-tooltip content="未上锁" v-if="item.locked==0">
                    <i class="content__menu__icon iconFamily icon-unlock" />
                  </el-tooltip>
                  <el-tooltip content="已上锁" v-else-if="item.locked==1">
                    <i class="content__menu__icon iconFamily icon-lock" />
                  </el-tooltip>
                </div>
                <div class="content__middle">
                  <el-tooltip content="预览">
                    <i class="content__menu__icon iconFamily icon-view" @click="handleView(item)" />
                  </el-tooltip>
                  <el-tooltip content="编辑">
                    <i class="content__menu__icon iconFamily icon-edit" @click="handleEdit(item)" />
                  </el-tooltip>
                  <el-tooltip content="导出">
                    <i class="content__menu__icon iconFamily icon-upload" @click="handleExport(item)" />
                  </el-tooltip>
                  <el-tooltip content="删除">
                    <i class="content__menu__icon iconFamily icon-delete" @click="handleDel(item)" />
                  </el-tooltip>
                </div>
              </div>
            </div>
            <div class="content__main">
              <span class="content__name">{{item.title}}</span>
              <div class="content__menulist">
                <span class="content__status"
                      :class="{'is-active':item.status}">
                   <span class="circle"></span>
                  {{item.status==1?'已发布':'未发布'}}
                </span>
              </div>
            </div>
          </div>
        </div>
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
        <el-button size="small" @click="show = false">取消</el-button>
        <el-button size="small"
                   type="primary"
                   @click="handleSubmitCategory">确定</el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog title="该操作需要先解锁大屏"
             width="30%"
             v-model="show1"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div style="width: 100%;height: 50px;">
      <el-form size="small"
               ref="vdtForm"
               :model="vdtForm"
               :rules="vdtRules"
               style="margin: -10px;">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="password">
              <el-input  type="password"
                         v-model="vdtForm.password"
                         placeholder="请输入解锁口令"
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
                   @click="handleValidate"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
  <el-dialog title="该操作需要管理员密码"
             width="30%"
             v-model="show2"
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
        <el-button size="small" @click="show2 = false"> 取消 </el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleConfirm"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import { deepClone } from '@/assets/js/utils/utils';
import crypto from '@/assets/js/utils/crypto';
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "pageScreen",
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
      vdtForm: {
        password: ""
      },
      vdtRules: {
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

      activeCategory: 'screen_template',
      title: "",
      show: false,
      categoryList: [],
      compareCategoryList:[],
      screenList: [],
      isEmpty: false,
      search:'',
      page: {
        curPage: 1,
        pageSize: 10,
        itemTotal: 0,
      },
      itemScreen: {},
      operate: "",
      show1: false,
      loading: false,
      show2: false,
      row: {},
    }
  },
  created () {
    this.initCategoryList();
  },
  mounted () {
    this.height = document.body.clientHeight - 230;
    this.initScreenList();
  },
  methods: {
    initCategoryList() {
      httpRequest({
        url: '/category/list',
        method: 'get'
      }).then(res => {
        const data = res.data;
        this.categoryList = data.categoryList;
      }).catch(err => {
        console.log(err);
      });
    },
    initScreenList() {
      let loading = this.$loading({
        lock: true,
        text: '正在加载大屏，请稍后...',
        background: 'rgba(32, 32, 32, 0.8)',
        target: document.querySelector('.content')
      });
      const params = {
        screenCategory: this.activeCategory,
        search: this.search,
        current: this.page.curPage,
        size: this.page.pageSize,
      }
      httpRequest({
        url: '/screen/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.page.itemTotal = data.total;
          this.screenList = [];
          this.isEmpty = true;
        } else {
          this.page.itemTotal = data.total;
          this.screenList = data.records;
          if (this.screenList.length > 0) {
            this.screenList.forEach((item) => {
              item._display =false;
            });
          }
        }
        loading.close();
      }).catch(err => {
        console.log(err);
        loading.close();
      });
    },
    handleAddCategory() {
      this.title = "添加类别";
      this.ctyForm.id = 0;
      this.ctyForm.name = "";
      this.ctyForm.category = "";
      this.show = true;
    },
    handleEditCategory(index, row) {
      this.title = "编辑类别";
      this.ctyForm.id = row.id;
      this.ctyForm.name = row.name;
      this.ctyForm.category = row.category;
      this.ctyForm.oldCategory = row.category;
      this.compareCategoryList = deepClone(this.categoryList);
      this.compareCategoryList.splice(index,1);
      this.show = true;
    },
    handleDeleteCategory(index, row) {
      this.show2 = true;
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
            this.show2 = false;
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
                if(this.row.category == this.activeCategory) {
                  this.activeCategory = 'screen_template';
                  this.page.curPage = 1;
                  this.search = '';
                  this.initScreenList();
                }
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
    handleSubmitCategory() {
      if(this.title == "编辑类别") {
        this.$refs.ctyForm.validate(async valid => {
          if (!valid) return;
          let num = 0;
          for (let categoryItem of this.compareCategoryList) {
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
              if(this.ctyForm.oldCategory == this.activeCategory) {
                this.activeCategory = this.ctyForm.category.toLowerCase();
              }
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
    handleSelectCategory(category) {
      this.activeCategory = category;
      this.page.curPage = 1;
      this.search = '';
      this.isEmpty = false;
      this.initScreenList();
    },
    handleCurrentChange (val) {
      this.page.curPage = val;
      this.initScreenList();
    },
    handleSizeChange (val) {
      this.page.pageSize = val;
      this.initScreenList();
    },
    handleBuild () {
      let routeUrl = this.$router.resolve({
        name: 'build',
        params:{
          id: 0,
          title: 'New',
          category: this.activeCategory
        }
      });
      window.open(routeUrl.href, '_self');
    },
    handleExport (item) {
      if (item.locked ==0) {
        item._display=false;
        let loading = this.$loading({
          lock: true,
          text: '正在导出，请稍后...',
          background: 'rgba(0, 0, 0, 0.8)',
          target: document.querySelector("[display= true]")
        });
        this.$nextTick( () => {
          const params = {
            screenCategory: this.activeCategory,
            screenID: item.id
          }
          httpRequest({
            url: '/screen/get',
            method: 'get',
            params: params
          }).then(res => {
            const data = res.data;
            let { config,component } = data;
            let screenData = {
              config: JSON.parse(config),
              component: JSON.parse(component)
            }
            function downFile(url, fileName) {
              const link = document.createElement('a');
              link.href = url;
              link.download = fileName;
              link.click();
              link.remove();
            }
            const fileData = `//将大屏配置文件view.sn 放入部署容器根目录 \n const option =${JSON.stringify(screenData, null, 4)}`;
            const cryptoData = crypto.encrypt(fileData);
            //const blob = new Blob([`//将大屏配置文件view.js 放入部署容器根目录 \n const option =${JSON.stringify(screenData, null, 4)}`], { type: 'text/plain;charset=utf-8' });
            const blob = new Blob([cryptoData], { type: 'text/plain;charset=utf-8' });
            downFile(URL.createObjectURL(blob), "view.sn");
            loading.close();
            this.$message.success('大屏导出成功');
          }).catch(err => {
            console.log(err);
            loading.close();
            this.$message.success('大屏导出失败');
          });
        });
      } else {
        this.show1 = true;
        this.operate = "export";
        this.itemScreen = item;
      }
    },
    handleDel (item) {
      if (item.locked ==0) {
        this.$confirm('是否永久删除?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          httpRequest({
            url: '/screen/delete',
            method: 'post',
            params: {
              screenCategory: this.activeCategory,
              screenID: item.id
            }
          }).then(() => {
            this.initScreenList();
            this.$message.success('大屏删除成功!')
          }).catch(err => {
            console.log(err);
            this.$message.error('大屏删除失败!')
          });
        });
      } else {
        this.show1 = true;
        this.operate = "delete";
        this.itemScreen = item;
      }
    },
    handleEdit (item) {
      if (item.locked ==0) {
        let routeUrl = this.$router.resolve({
          name: 'build',
          params:{
            id: item.id,
            title: item.title,
            category: this.activeCategory
          }
        })
        window.open(routeUrl.href, '_self');
      } else {
        this.show1 = true;
        this.operate = "edit";
        this.itemScreen = item;
      }
    },
    handleView (item) {
      if (item.locked ==0) {
        let routeUrl = this.$router.resolve({
          name: 'view',
          params:{
            id: item.id,
            title: item.title,
            category: this.activeCategory
          }
        })
        window.open(routeUrl.href, '_blank');
      } else {
        this.show1 = true;
        this.operate = "view";
        this.itemScreen = item;
      }
    },
    handleValidate () {
      this.$refs.vdtForm.validate(async valid => {
        if (!valid) return;
        this.loading = true;
        const params = {
          screenCategory: this.activeCategory,
          screenID: this.itemScreen.id,
          password: this.vdtForm.password
        }
        httpRequest({
          url: '/confirmScreenPassword',
          method: 'post',
          params: params
        }).then(res => {
          const data = res.data;
          let { result } = data;
          if (result == "OK") {
            this.loading = false;
            this.vdtForm.password = "";
            this.show1 = false;
            if (this.operate == "view") {
              let routeUrl = this.$router.resolve({
                name: 'view',
                params:{
                  id: this.itemScreen.id,
                  title: this.itemScreen.title,
                  category: this.activeCategory
                }
              })
              window.open(routeUrl.href, '_blank');
            } else if (this.operate == "edit") {
              let routeUrl = this.$router.resolve({
                name: 'build',
                params:{
                  id: this.itemScreen.id,
                  title: this.itemScreen.title,
                  category: this.activeCategory
                }
              })
              window.open(routeUrl.href, '_self');
            } else if (this.operate == "export") {
              this.itemScreen._display=false;
              let loading = this.$loading({
                lock: true,
                text: '正在导出，请稍后...',
                background: 'rgba(0, 0, 0, 0.8)',
                target: document.querySelector("[display= true]")
              });
              this.$nextTick( () => {
                const params = {
                  screenCategory: this.activeCategory,
                  screenID: this.itemScreen.id
                }
                httpRequest({
                  url: '/screen/get',
                  method: 'get',
                  params: params
                }).then(res => {
                  const data = res.data;
                  let { config,component } = data;
                  let screenData = {
                    config: JSON.parse(config),
                    component: JSON.parse(component)
                  }
                  function downFile(url, fileName) {
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = fileName;
                    link.click();
                    link.remove();
                  }
                  const fileData = `//将大屏文件view.sn 放入部署容器根目录 \n const option =${JSON.stringify(screenData, null, 4)}`;
                  const cryptoData = crypto.encrypt(fileData);
                  const blob = new Blob([cryptoData], { type: 'text/plain;charset=utf-8' });
                  downFile(URL.createObjectURL(blob), "view.sn");
                  loading.close();
                  this.$message.success('大屏导出成功!');
                }).catch(err => {
                  console.log(err);
                  loading.close();
                  this.$message.error('大屏导出失败!');
                });
              });
            } else if (this.operate == "delete") {
              httpRequest({
                url: '/screen/delete',
                method: 'post',
                params: {
                  screenCategory: this.activeCategory,
                  screenID: this.itemScreen.id
                }
              }).then(() => {
                this.initScreenList();
                this.$message.success('大屏删除成功!')
              }).catch(err => {
                console.log(err);
                this.$message.error('大屏删除失败!')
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
    handleScreenSearch() {
      this.initScreenList()
    }
  }
}
</script>

<style lang="scss" scoped>
.screen {
  height:100%;
  .menu {
    padding-top:10px;
    li {
      padding-left: 40px;
      position: relative;
      height: 50px;
      font-size: 15px;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      color:#fff;
      .categoryItem {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
      }
      i {
        margin-right:5px;
      }
      .el-icon--more {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        width: 5px;
        margin-bottom: 8px;
        transform: rotate(90deg);
        transition: opacity 0.3s ease-in-out; /* 设置过渡效果 */
        opacity: 0; /* 初始设为透明 */
      }
      .showable {
        width:10px;
        hight:10px;
      }
      .showable:hover .el-icon--more {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        width: 5px;
        margin-bottom: 8px;
        transform: rotate(90deg);
        opacity: 1;
      }
    }
    li:hover {
      color:#3365b9
    }
    li.is-active {
      background-image: url(../../../assets/img/menu-img.png);
      background-repeat:round
    }
    li.is-active:hover {
      color:#fff
    }
  }
  .hoverable {
    padding-left: 40px;
    position: absolute;
    bottom: -10px;
    height: 50px;
    width: 120px;
  }
  .hoverable:hover .add {
    font-size: 15px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    color:#ffffff;
    opacity: 1;
    i {
      margin-right:5px;
    }
  }
  .add {
    font-size: 15px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    cursor: pointer;
    color:#ffffff;
    transition: opacity 0.5s ease-in-out; /* 设置过渡效果 */
    opacity: 0; /* 初始设为透明 */
    i {
      margin-right:5px;
    }
  }
  .content__header {
    padding-right: 50px;
    width: 100%;
    height:100px !important;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content:space-between;
    align-items: center;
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
  .content__empty {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    justify-content: center;
  }
  .content__box {
    width: 100%;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap:wrap
  }
  .content__nav {
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content:space-between;
  }
  .content__add {
    margin: 10px 0 10px 16px;
    width: 200px;
    height: 80px;
    padding: 0px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border: 1px solid rgba(64,158,255, .9);
    color: #ffffff;
    position: relative;
    -webkit-box-align: center;
    -ms-flex-align: center;
    display: flex;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    background-image: url(../../../assets/img/new-project.gif);
    font-size: 15px;
    cursor:pointer;
    &:hover {
      -webkit-box-shadow: 0 0 10px 0 rgba(64,158,255, .9);
      box-shadow: 0 0 10px 0 rgba(64,158,255, .9);
    }
    img {
      width: 100%;
      height:100%
    }
    p {
      letter-spacing:5px
    }
  }
  .content__search{
    width: 30%;
  }
  .content {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap:wrap;
  }
  .content__item {
    position: relative;
    margin: 16px;
    display: -webkit-box;
    display: -ms-flexbox;
    display:flex;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    width: 266px;
    height: 184px;
    border: 1px solid #3a4659;
    overflow:hidden;
    &:hover {
      -webkit-box-shadow: 0 0 20px 0 #000;
      box-shadow: 0 0 20px 0 #000;
      border:1px solid rgba(205,208,214, .9)
    }
  }
  .content__info {
    position: relative;
    height:calc(100% - 36px);
    img {
      width: 100%;
      height:100%
    }
  }
  .content__menu {
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(0, 0, 0, .8);
    width: 100%;
    height: 100%;
    -webkit-backdrop-filter: blur(3px);
    backdrop-filter: blur(3px);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction:column;
    .content__right {
      position: absolute;
      top: 5px;
      right:10px
    }
    .content__middle {
      display: -webkit-box;
      display: -ms-flexbox;
      display:flex
    }
    .content__menu__icon {
      cursor: pointer;
      margin: 0 5px;
      color: #fff;
      font-size:20px
    }
  }
  .content__main {
    font-size: 12px;
    width: 100%;
    height: 36px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    position: absolute;
    bottom: 0;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    background: #2f3f62;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    padding: 0 10px;
    color:#ffffff;
    .content__name {
      width: 100px;
      padding: 0 5px;
      line-height: 28px;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      border:1px solid transparent
    }
    .content__menulist {
      display: -webkit-box;
      display: -ms-flexbox;
      display:flex;
      .content__status {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items:center;
        .circle {
          margin-right: 5px;
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #F56C6C;
        }
        &.is-active .circle {
          background-color: #67C23A;
        }
      }
    }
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
<style lang="scss">
.el-popper .el-dropdown-menu {
  background-color: #2a2a2b;  // 背景颜色
  .el-dropdown-menu__item { // 下拉菜单文字颜色
    color: #fff !important;
    background-color: transparent;
  }
  .popper__arrow::after {
    border-bottom-color: #0f93ee !important;
    border-top-color: #0f93ee !important;
  }
  .el-dropdown-menu__item:not(.is-disabled):hover {
    background: #0f93ee !important;
  }
}
</style>
