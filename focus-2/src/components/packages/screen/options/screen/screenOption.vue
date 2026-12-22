<!-- 大屏配置 -->
<template>
  <el-scrollbar>
    <div style="margin:10px;">
      <template v-if="activeTab==0">
        <el-form label-width="60px"
                 label-position="left"
                 size="small">
          <el-form-item label="大屏名称">
            <el-input   v-model="screenInfo.title"
                        type="textarea"
                        :rows="1"></el-input>
          </el-form-item>
          <el-form-item label="大屏作者">
            <el-input   v-model="screenInfo.createAuthor"
                        type="textarea"
                        :rows="1"></el-input>
          </el-form-item>
          <el-form-item label="大屏简介">
            <el-input   v-model="screenInfo.info"
                        type="textarea"
                        :rows="5"></el-input>
          </el-form-item>
          <el-form-item label="大屏上锁">
            <div class="flex">
              <el-switch v-model="screenInfo.locked"
                         active-value="1"
                         inactive-value="0">
              </el-switch>
              <el-input  type="password"  placeholder="锁屏密码" :readonly="isReadonly"
                         v-model="screenInfo.password">
              </el-input>
            </div>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==1">
        <el-form label-width="60px"
                 label-position="left"
                 size="small">
          <el-form-item label="大屏大小">
            <div class="flex">
              <el-input-number  controls-position="right" v-model="config.width" style="width:calc(50% - 15px);"></el-input-number>
              <span>&nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;</span>
              <el-input-number  controls-position="right" v-model="config.height" style="width:calc(50% - 15px);"></el-input-number>
            </div>
          </el-form-item>
          <el-form-item label="背景颜色">
            <el-input clearable placeholder="请选择背景颜色"
                      v-model="config.backgroundColor">
              <template #append>
                <el-color-picker show-alpha color-format="rgb" v-model="config.backgroundColor" />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="背景图片">
            <div class="image-block">
              <el-image :src="config.backgroundImage"
                        @click="handleOpenImg"
                        alt="背景"
                        width="100%" height="100%">
                <template #error>
                  <div class="image-slot" @click="handleOpenImg">
                    <p>无背景图片</p>
                  </div>
                </template>
              </el-image>
            </div>
          </el-form-item>
          <el-form-item label="背景图片">
            <el-input clearable
                      v-model="config.backgroundImage">
              <template #append>
                <i class="iconFamily icon-picture" @click="handleOpenImg" />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="预览方式">
            <el-radio-group v-model="config.screen">
              <el-radio label="x">X轴铺满，Y轴自适应滚动</el-radio>
              <el-radio label="y">Y轴铺满，X轴自适应滚动</el-radio>
              <el-radio label="xy">强行拉伸画面，填充所有视图</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==2">

      </template>
      <template v-else-if="activeTab==3">

      </template>
    </div>
  </el-scrollbar>
  <!--背景选择对话框-->
  <el-dialog title="背景图库"
             width="50%"
             v-model="show1"
             :close-on-click-modal="false"
             append-to-body
             align-center
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <el-tabs class="imgList__header" v-model="tabActive">
      <el-tab-pane v-for="(item,index) in imgList"
                   :label="item.name"
                   :key="index"
                   :name="index">
        <div class="imgList__content">
          <el-upload v-if="index==1"
                     class="imgList__border"
                     :on-success="onSuccess"
                     :on-progress="onProgress"
                     :show-file-list="false"
                     :action="url+'/upload/?folder=screenbg'"
                     :headers="headers"
                     multiple
                     list-type="picture">
            <template #trigger>
              <el-button size="small"
                         :loading="loading"
                         type="primary">点击上传</el-button>
            </template>
          </el-upload>
          <div class="imgList__border"
               v-for="(citem,cindex) in imgList[index].list"
               :key="cindex">
            <img :src="citem.path"
                 @click="handleSetImg(citem.path)" />
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </el-dialog>
</template>

<script>
import store from "store";
export default {
  name: "screenOption",
  inject: ["contain"],
  data () {
    return {
      //背景选择对话框
      loading: false,
      show1: false,
      url: '',
      tabActive: 0,
      imgList: [],
      headers: {},
    }
  },
  mounted() {
    this.imgList = this.getImgList();
    this.headers = {
      token: store.get('token')
    }
  },
  computed: {
    activeTab() {
      return this.contain.activeTab;
    },
    screenInfo() {
      return this.contain.screenInfo;
    },
    config() {
      return this.contain.config;
    },
    isReadonly() {
      if (this.screenInfo.locked == 0) {
        return true;
      } else {
        return false;
      }
    }
  },
  methods: {
    getImgList () {
      function concat (prop, count, type, extend = [], defaults) {
        let list = [];
        for (let i = 0; i <= count; i++) {
          list.push({
            label: prop + i,
            path: `/background/${prop}/${prop}${i}.${extend.includes(i) ? defaults : type}`
          })
        }
        return list;
      }
      return [{
        name: '背景',
        list: concat('bg', 18, 'jpg', [0, 1, 2, 3], 'png'),
      }, {
        name: '自定义',
        list:  store.get('imgList') || []
      }]
    },

    onProgress () {
      this.loading = true;
    },
    onSuccess ( res ) {
      const url = res.link;
      let list = store.get('imgList') || [];
      let num = list.length;
      const imgItem = {
        label: "self" + num,
        path: url
      }
      list.push(imgItem);
      store.set('imgList', list);
      this.imgList = this.getImgList();
      this.loading = false;
    },
    handleClose () {
      this.show = false;
    },
    handleOpenImg () {
      this.show1 = true;
    },
    handleSetImg ( path ) {
      this.show1 = false;
      this.config.backgroundImage = path;
    },
  }
}
</script>

<style lang="scss" scoped>
:deep(.el-form-item__label) {
  color: #bcc8d5;
  background: #212528
}
.flex {
  text-align: center;
  width: 100%;
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  gap: 5px;
}
.image-block {
  width: 100%;
  height: 180px;
  overflow:hidden;
}
.image-slot {
  width: 300px;
  height: 180px;
  background: var(--el-fill-color-light);
  color: var(--el-text-color-secondary);
  font-size: 15px;
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: center;
  align-items: center;
}
.divider {
  margin-top: -10px;
}
.imgList {
  &__header {
    margin-top: -20px;
    :deep(.el-tabs__active-bar) {
      height: 2px !important;
      width: 25px !important;
      background-color: #2681ff !important;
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
        padding: 10px;
        color:hsla(0, 0%, 100%, .82) !important;
        background: transparent !important;
        text-align: center;
        font-size: 13px !important;
        &:hover {
          color: #ffffff !important;
          background: transparent !important;
        }
        &.is-active {
          color:rgba(64,158,255, .82) !important;
          font-weight: 700 !important;
          background: transparent !important;
          &:hover {
            color: #2681ff !important;
            font-weight: 900 !important;
            background: transparent !important;
          }
        }
      }
    }
  }
  &__content {
    height: 500px;
    margin: 0px;
    overflow: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-content: flex-start;
  }
  &__border {
    padding: 0px;
    width: 200px;
    height: 100px;
    margin-right: 10px;
    margin-top: 10px;
    border-radius: 5px;
    text-align: center;
    background-color: #333;
    overflow: hidden;
    .el-button {
      width: 200px;
      height: 100px;
    }
    img {
      width: 100%;
      height: 100%;
    }
    &:hover {
      cursor: pointer;
      -webkit-box-shadow: 0 0 10px 0 #000;
      box-shadow: 0 0 10px 0 #000;
      border:2px solid #006eff;
    }
  }
}
</style>