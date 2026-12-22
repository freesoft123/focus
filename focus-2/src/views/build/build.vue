<template>
  <div class="build">
    <el-container style="height: 100%">
      <el-header class="head">
        <div class="head_info">
          <i class="iconFamily icon-dataline"></i>
          <span>Apolloo-{{screenInfo.title}}</span>
        </div>
        <div class="head_actions">
          <div class="head_btn"
               :class="{'head_btn--disabled':!canUndo}"
               @click="handleEditorUndo">
            <el-tooltip effect="dark"
                        content="撤销"
                        placement="top">
              <i class="iconFamily icon-refreshleft" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               :class="{'head_btn--disabled':!canRedo}"
               @click="handleEditorRedo">
            <el-tooltip effect="dark"
                        content="重做"
                        placement="top">
              <i class="iconFamily icon-refreshright" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleDeleteSelect">
            <el-tooltip effect="dark"
                        content="删除"
                        placement="top">
              <i class="iconFamily icon-remove" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleClearCanvas">
            <el-tooltip effect="dark"
                        content="清空画布"
                        placement="top">
              <i class="iconFamily icon-clear" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleScreenShot">
            <el-tooltip effect="dark"
                        content="大屏截图"
                        placement="top">
              <i class="iconFamily icon-camera" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleView">
            <el-tooltip v-if="menuParams.menuShow"
                        effect="dark"
                        content="预览"
                        placement="top">
              <i class="iconFamily icon-view" />
            </el-tooltip>
            <el-tooltip v-else
                        effect="dark"
                        content="还原"
                        placement="top">
              <i class="iconFamily icon-hide" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleImport">
            <el-tooltip effect="dark"
                        content="导入"
                        placement="top">
              <i class="iconFamily icon-download" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleExport">
            <el-tooltip effect="dark"
                        content="导出"
                        placement="top">
              <i class="iconFamily icon-upload" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleSave">
            <el-tooltip effect="dark"
                        content="保存"
                        placement="top">
              <i class="iconFamily icon-save" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleShare">
            <el-tooltip effect="dark"
                        content="分享"
                        placement="top">
              <i class="iconFamily icon-share" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="$refs.sreeenSetting.show=true">
            <el-tooltip effect="dark"
                        content="设置"
                        placement="top">
              <i class="iconFamily icon-setting" />
            </el-tooltip>
          </div>
          <div class="head_btn"
               @click="handleGoIndex">
            <el-tooltip effect="dark"
                        content="主页"
                        placement="top">
              <i class="iconFamily icon-home" />
            </el-tooltip>
          </div>
        </div>
        <share ref="share"></share>
        <screenSetting ref="sreeenSetting"></screenSetting>
      </el-header>
      <el-container style="height: 100%">
        <el-aside class="menu"
                  :style="{'width':(this.menuParams.menuWidth) + 'px','min-width':(this.menuParams.minWidth) + 'px'}">
          <div class="menu_header"
               @click.self="handleInitActive">
            <div class="head_box">
              {{menuParams.menuTitle}}
              <div class="head_menu">
                <div class="head_btn"
                     :class="{'head_btn--active':menuParams.menuType==0}"
                     @click="menuParams.menuType=0,menuParams.menuTitle='组件'">
                  <i class="iconFamily icon-components" />
                </div>
                <div class="head_btn"
                     :class="{'head_btn--active':menuParams.menuType==1}"
                     @click="menuParams.menuType=1,menuParams.menuTitle='图层'">
                  <i class="iconFamily icon-layer" />
                </div>
              </div>
            </div>
          </div>
          <div class="menu_drag"
               ref="menuDrag"
               @mousedown="handleDrag($event,'menu')">
          </div>
          <div class="menu_content">
            <el-scrollbar>
              <menu-widgets :type="menuParams.menuType"></menu-widgets>
              <menu-layer :type="menuParams.menuType"></menu-layer>
            </el-scrollbar>
          </div>
        </el-aside>
        <el-main class="workspace">
          <!-- 工作区域 -->
          <div ref="sectionRef"
               id="section"
               class="section"
               @mousedown.stop="dragMousedown">
            <sketch-rule ref="sketchruleRef"
                         v-model:scale="sketchRuler.scale"
                         v-model:lock-line="sketchRuler.lockLine"
                         :thick="sketchRuler.thick"
                         :width="sketchRuler.width"
                         :height="sketchRuler.height"
                         :canvas-width="canvas.Width"
                         :canvas-height="canvas.Height"
                         :palette="sketchRuler.palette"
                         :snaps-obj="sketchRuler.snapsObj"
                         :panzoom-option="sketchRuler.panzoomOption"
                         :shadow="shadow"
                         :lines="sketchRuler.lines"
                         :show-ruler="sketchRuler.isShowRuler"
                         :is-show-refer-line="sketchRuler.isShowReferLine"
                         :autoCenter="sketchRuler.autoCenter"
                         :eyeIcon="sketchRuler.eyeIcon"
                         :closeEyeIcon="sketchRuler.closeEyeIcon">
              <template #default>
                <div class="canvas"
                     id="canvas"
                     ref="canvasRef"
                     data-type="page"
                     :style="canvasStyle">
                  <container ref="container"></container>
                </div>
              </template>
            </sketch-rule>
          </div>
        </el-main>
        <el-aside class="config"
                  :style="{'width':(this.configParams.configWidth) + 'px','min-width':(this.configParams.minWidth) + 'px'}">
          <div class="config_header">
            <el-tabs   v-model="activeTab"
                       type=""
                       class="config-tabs">
              <!-- 组件配置 -->
              <el-tab-pane name="0">
                <template #label>
                  <span>配置</span>
                </template>
                <!-- 组件样式 -->
              </el-tab-pane>
              <el-tab-pane name="1">
                <template #label>
                  <span>样式</span>
                </template>
              </el-tab-pane>
              <!-- 数据配置 -->
              <el-tab-pane name="2">
                <template #label>
                  <span>数据</span>
                </template>
              </el-tab-pane>
              <!-- 事件配置 -->
              <el-tab-pane name="3">
                <template #label>
                  <span>事件</span>
                </template>
              </el-tab-pane>
            </el-tabs>
          </div>
          <div class="config_drag"
               ref="configDrag"
               @mousedown="handleDrag($event,'config')">
          </div>
          <div class="config_content">
            <widgetSetting ref="widgetSetting"></widgetSetting>
            <editor ref="editor"></editor>
          </div>
        </el-aside>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import { screenInfo as defaultScreenInfo } from '@/assets/js/config/config';
import { config as defaultConfig } from '@/assets/js/config/config';
import { deepClone } from '@/assets/js/utils/utils';
import crypto from '@/assets/js/utils/crypto';
import share from './parts/share';
import editor from './parts/editor';
import screenSetting from './parts/screen-setting';
import widgetSetting from './parts/widget-setting';
import menuWidgets from './parts/menu-widgets';
import menuLayer from './parts/menu-layer';
import container from "./parts/container";
import SketchRule from 'vue3-sketch-ruler';
import { PanzoomEvent } from 'simple-panzoom';
import '@/assets/css/sketch-ruler.css';
import html2canvas from "html2canvas";
//import { snapdom, preCache } from "@zumer/snapdom";
import httpRequest from "@/assets/js/axios/axios";

export default {
  name: "toBuild",
  provide () {
    return {
      main: this,
      contain: this
    };
  },
  data () {
      return {
        canvas:{
          Width: 0,
          Height: 0,
        },
        screenInfo: {},
        config: {},
        nav: [],
        obj: {},
        active: [],
        activeIndex: null,
        activeOverIndex: null,
        activeTab: '0',
        menuParams: {
          menuShow: true,
          menuType: 0,
          menuWidth: 200,
          minWidth: 150,
          menuTitle:'组件'
        },
        configParams: {
          configWidth: 0,
          minWidth: 0
        },
        currentHistoryIndex: -1,
        cacheList: {
          timer: null,
          nav: null,
          copy: null,
          history: []
        },
        loading: '',
        key: '',
        form: {},
        // 标尺
        sketchRuler:{
          width: document.body.clientWidth,
          height: document.body.clientHeight,
          scale: 1,
          thick: 20,
          palette: {
            bgColor: 'transparent',
            hoverBg: '#fff',
            hoverColor: '#000',
            longfgColor: '#BABBBC', // ruler longer mark color
            fontColor: '#DEDEDE', // ruler font color
            shadowColor: '#525252', // ruler shadow color
            lineColor: '#EB5648',
            borderColor: '#B5B5B5'
          },
          snapsObj: {
            h: [0, 100, 200],
            v: [130]
          },
          panzoomOption: {
            maxScale: 3,
            minScale: 0.3,
            //startX: 0,   // 画布距离左边框距离, 如果想自动,那么不要传
            //startY: 0,   // 画布距离顶边框距离, 如果想自动,那么不要传
            disablePan: false,
            disableZoom: false,
            contain: 'none', // 'inside' | 'outside' | 'none'
            handleStartEvent: (event = PanzoomEvent['panzoomstart']) => {
              event.preventDefault()
              console.log('handleStartEvent', event)
            }
          },
          lines: {
            h: [],
            v: []
          },
          lockLine: false,
          isShowRuler: true,
          isShowReferLine: true,
          autoCenter: true,
          eyeIcon: require('@/assets/img/build/biaochikai.png'),
          closeEyeIcon: require('@/assets/img/build/biaochiguan.png')
        }
      }
  },
  created () {
    this.initData();
  },
  mounted () {
    this.editorInstanceMap = new Map();
  },
  components: {
    share,
    editor,
    screenSetting,
    widgetSetting,
    menuWidgets,
    menuLayer,
    SketchRule,
    container
  },
  computed: {
    shadow () {
      return {
        x: -5000,
        y: -3000,
        width: 10000,
        height: 6000
      }
    },
    // 能否撤销
    canUndo () {
      return this.currentHistoryIndex > 0
    },
    canRedo () {
      return this.cacheList.history.length > this.currentHistoryIndex + 1
    },
    isActive () {
      return this.activeIndex
    },
    isSelectActive () {
      return this.active.length > 1;
    },
    list () {
      let result = [];
      const detail = (list) => {
        list.forEach(item => {
          result.push(item)
          if (item.children) detail(item.children);
        })
      }
      detail(this.nav);
      const len = result.length - 1;
      result.forEach((ele, index) => ele.zIndex = len - index)
      return result
    },
    activeObj () {
      let item = this.findList(this.activeIndex) || {}
      return item
    },
    activeList () {
      let result = []
      this.active.forEach(ele => {
        let item = this.findnav(ele);
        result.push(item.item);
      })
      return result
    },
    canvasStyle () {
      return {
        width: (this.canvas.Width) + 'px',
        height: (this.canvas.Height) + 'px'
      }
    }
  },
  watch: {
    nav: {
      handler (val) {
        this.recordHistoryCache(val)
      },
      deep: true
    },
  },
  methods: {
    // 初始化标尺数值
    handleResize () {
      this.$nextTick(() => {
        if (this.$refs.sketchruleRef) {
          this.$refs.sketchruleRef.initPanzoom()
        }
      });
    },
    //初始化数据
    initData () {
      let screenID = this.$route.params.id;
      this.screenInfo = defaultScreenInfo;
      this.config = defaultConfig;
      this.nav = [];
      if (screenID > 0) {
        this.$nextTick(() => {
          this.$refs.container.$refs.loading.show();
          const params = {
            screenCategory: this.$route.params.category,
            screenID: this.$route.params.id
          }
          httpRequest({
            url: '/screen/get',
            method: 'get',
            params: params
          }).then(res => {
            const data = res.data;
            let { id,title,info,backgroundUrl,status,createAuthor,createTime,updateAuthor,updateTime,locked,password,config,component } = data;
            let screenInfoRES = {
              id: id,
              title: title,
              info: info,
              backgroundUrl: backgroundUrl,
              status: status,
              createAuthor:createAuthor,
              createTime:createTime,
              updateAuthor:updateAuthor,
              updateTime:updateTime,
              locked:locked,
              password: password
            };
            let configRES = JSON.parse(config);
            let componentRES = JSON.parse(component);
            this.screenInfo = Object.assign({},defaultScreenInfo,screenInfoRES);
            this.config = Object.assign({},defaultConfig,configRES);
            this.nav = componentRES;
            this.$refs.container.initSize();
            this.$refs.container.$refs.loading.hide();
          }).catch(err => {
            this.$refs.container.$refs.loading.hide();
            console.log(err);
          });
        })
      }
    },
    dragMousedown () {
      this.handleInitActive()
    },
    handleGoIndex () {
      this.$router.push({ path: '/' });
    },
    handleView () {
      this.menuParams.menuShow = !this.menuParams.menuShow;
      if (this.menuParams.menuShow) {
        this.menuParams.menuWidth = 200;
        this.menuParams.minWidth = 150;
      } else {
        this.menuParams.menuWidth = 0;
        this.menuParams.minWidth = 0;
        this.configParams.configWidth = 0;
        this.configParams.minWidth = 0;
      }
      this.handleInitActive();
      this.$refs.container.initSize();
    },
    handleSet () {
      this.$nextTick(() => {
        this.handleInitActive();
        this.$refs.container.initSize();
      })
    },
    handleSave () {
      let loading = this.$loading({
        lock: true,
        text: '正在保存，请稍后...',
        background: 'rgba(0, 0, 0, 0.8)',
        target: document.querySelector('.canvas')
      });

      this.handleInitActive();

      this.$nextTick(() => {
        html2canvas(document.querySelector('.canvas'), {
          useCORS: true,
          allowTaint: false,
          backgroundColor: null,
          logging: false,
          //html2canvas中配置两个配置项,`scale`和`dpi`，防止图片模糊
          dpi: 192, // 将分辨率提高到特定的dpi,默认值为96
          scale: 2 // 用于渲染的比例尺。默认为浏览器设备像素比率。默认值是1，手机端设置成2
        }).then(canvas => {
          function dataURLtoFile(dataurl, filename) {
            var arr = dataurl.split(','),
                mime = arr[0].match(/:(.*?);/)[1],
                bstr = atob(arr[1]),
                n = bstr.length,
                u8arr = new Uint8Array(n);
            while (n--) {
              u8arr[n] = bstr.charCodeAt(n);
            }
            return new File([u8arr], filename, { type: mime });
          }
          var file = dataURLtoFile(canvas.toDataURL('image/jpeg', 0.1), new Date().getTime() + '.jpg');
          var formData = new FormData();
          formData.append('file', file);
          formData.append('folder', "screenshot");
          httpRequest({
            method: 'post',
            url: '/upload',
            headers: { "Content-Type": "multipart/form-data" },
            data:formData
          }).then(res => {
            const data = res.data;
            const url = data.link;
            let screenInfo = Object.assign( this.screenInfo, { backgroundUrl: url, updateTime:new Date().getTime() });
            let formParams = {
              screenCategory: this.$route.params.category,
            }
            let formData = {
              ...screenInfo,
              ...{
                config: JSON.stringify(this.config),
                component: JSON.stringify(this.nav),
              }
            }
            httpRequest({
              url: '/screen/save',
              method: 'post',
              headers: { "Content-Type":"application/json" },
              data: formData,
              params: formParams
            }).then(res => {
              const data = res.data;
              if (data.screenID == 0) {
                loading.close();
                this.$message.error('大屏保存类别不存在!');
              } else {
                this.screenInfo.id = data.screenID;
                loading.close();
                this.$message.success('大屏保存成功!');
              }
            }).catch(err => {
              console.log(err);
              loading.close();
              this.$message.error('大屏保存失败，请检查服务端配置!')
            })
          }).catch(err => {
            console.log(err);
            loading.close();
            this.$message.error('大屏截屏保存失败，请检查服务端配置!')
          })
        }).catch(err => {
          console.log(err);
          loading.close();
          this.$message.error('大屏截屏失败!')
        })
      })
    },
    handleScreenShot () {
      this.$confirm('是否导出大屏截图？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
       }).then( () => {
        html2canvas(document.querySelector('.canvas'), {
          useCORS: true,
          allowTaint: false,
          backgroundColor: null,
          logging: false,
          //html2canvas中配置两个配置项,`scale`和`dpi`，防止图片模糊
          dpi: 192, // 将分辨率提高到特定的dpi,默认值为96
          scale: 2 // 用于渲染的比例尺。默认为浏览器设备像素比率。默认值是1，手机端设置成2
        }).then(canvas => {
          function downFile(url, fileName) {
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            link.click();
            link.remove();
          }
          downFile(canvas.toDataURL("image/jpeg", 0.8), this.screenInfo.title);
          this.$message.success('大屏截图导出成功!');
        });
        /*const capture = await snapdom(document.querySelector('.canvas'), {
          scale: window.devicePixelRatio * 2,
          backgroundColor: '#fff',
          quality: 0.8,
          embedFonts: true,
          compress: true
        });
        await preCache(capture);
        await capture.download({
          format: 'jpeg',
          filename: this.screenInfo.title + `${new Date().toISOString().split('T')[0]}`
        })*/
      }).catch(err => {
        console.log(err);
        this.$message.error('大屏截图失败!');
      });
    },
    handleShare () {
      this.$refs.share.handleShow();
    },
    handleInitActive () {
      this.active = [];
      this.activeIndex = null;
    },
    handleDrag (e, name) {
      let resize = this.$refs[name + 'Drag']
      if (!resize) return
      let startX = e.clientX;
      document.onmousemove = (e) => {
        let endX = e.clientX;
        let moveLen = endX - startX;
        startX = endX;
        this[name + 'Params'][name + 'Width'] += name == 'config' ? -moveLen : moveLen;
        this.$refs.container.initSize();
      };
      document.onmouseup = () => {
        document.onmousemove = null;
        document.onmouseup = null;
      };
      return false;
    },
    handleImport () {
      let save = this;
      function uploadFile() {
        const link = document.createElement('input');
        link.type = 'file';
        link.onchange = (evt =>{
          if (evt.target.files.length == 0) {
            console.log('No file selected');
            save.$message.success('未选择文件!')
            return;
          }
          var file = evt.target.files[0];
          var reader = new FileReader();
          let loading;
          reader.onloadstart= function() {
            loading = save.$loading({
              lock: true,
              text: '正在导入，请稍后...',
              background: 'rgba(0, 0, 0, 0.8)',
              target: document.querySelector(".canvas")
            });
          };
          reader.onload = function(e) {
            var cryptoContent = e.target.result;
            var fileContent = crypto.decrypt(cryptoContent);
            if (fileContent.includes('const option')) {
              let option = JSON.parse(fileContent.slice(fileContent.indexOf('{')));
              save.config = option.config;
              save.nav = option.component;
              loading.close();
              save.$message.success('导入成功!')
            } else {
              loading.close();
              save.$message.success('导入文件错误!')
            }

          };
          reader.onerror = function(e) {
            console.log(e)
            loading.close();
            save.$message.success('导入失败!')
          };
          reader.readAsText(file);
        })
        link.click();
      }
      uploadFile();
    },
    handleExport () {
      let loading = this.$loading({
        lock: true,
        text: '正在导出，请稍后...',
        background: 'rgba(0, 0, 0, 0.8)',
        target: document.querySelector('.canvas')
      });

      this.$nextTick( () => {
        let screenData = {
          config: this.config,
          component: this.nav
        }
        function downFile(url, fileName) {
          const link = document.createElement('a');
          link.href = url;
          link.download = fileName;
          link.click();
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
          this.$message.success('大屏导出失败!');
      });
    },
    //删除图层
    handleDeleteSelect () {
      if ( this.active.length === 0 ) {
        alert('请先选择图层!');
      } else {
        this.$confirm(`是否删除所选图层?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.active.forEach(index => {
            let { itemList, itemIndex } = this.findnav(index);
            itemList.splice(itemIndex, 1);
          })
          this.handleInitActive();
        })
      }
    },
    //清空画布
    handleClearCanvas () {
      if ( this.nav.length === 0 ) {
        alert('画布没有图层，无需清空!')
      } else {
        this.$confirm('此操作将清空画布, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.nav = [];
          this.handleInitActive();
        })
      }
    },
    selectNav (index) {
      if (this.isKeysCtrl) {
        if (Array.isArray(index)) {
          this.active = this.active.concat(index)
        } else {
          this.active.push(index);
        }
      } else if (Array.isArray(index)) {
        this.active = index;
        this.activeIndex = index[index.length - 1];
      } else if (this.active.includes(index)) {
        this.activeIndex = index;
      } else {
        this.active = [index];
        this.activeIndex = index;
      }
    },
    recordHistoryCache (val) {
      const debounce = (func, delay) => {
        return () => {
          let context = this;
          let args = arguments;
          clearTimeout(this.cacheList.timer);
          this.cacheList.timer = setTimeout(() => {
            func.apply(context, args);
          }, delay);
        }
      }
      const callback = () => {
        let nav = JSON.stringify(val)
        if (nav != this.cacheList.nav) {
          this.cacheList.nav = nav
          this.addHistoryCache(val)
        }
      }
      debounce(callback, 300)()
    },
    addHistoryCache (val) {
      if (this.currentHistoryIndex + 1 < this.cacheList.history.length) {
        this.cacheList.history.splice(this.currentHistoryIndex + 1)
      }
      this.cacheList.history.push({
        nav: deepClone(val),
      });
      this.currentHistoryIndex++;
    },
    handleEditorUndo () {
      if (!this.canUndo) return
      this.currentHistoryIndex--;
      this.recoveryHistoryCache();
    },
    handleEditorRedo () {
      if (!this.canRedo) return;
      this.currentHistoryIndex++
      this.recoveryHistoryCache()
    },
    recoveryHistoryCache () {
      const prevState = this.cacheList.history[this.currentHistoryIndex];
      this.nav = deepClone(prevState.nav);
      this.cacheList.nav = JSON.stringify(prevState.nav);
    },
    findnav (id) {
      let result = {}
      const detail = ( list ) => {
        list.forEach((item, index) => {
          if (id === item.index) {
            result = {
              index: item.index,
              item: item,
              itemIndex: index,
              itemLen: list.length - 1,
              itemList: list
            }
          }
        })
      }
      detail(this.nav)
      return result
    },
    findList (index) {
      return this.list.find(ele => ele.index == index) || {}
    }
  }
}
</script>

<style lang="scss" scoped>
.build {
  position: relative;
  width: 100%;
  height:100%;
  .head {
    position: relative;
    height: 40px;
    z-index: 100;
    align-items: center;
    user-select: none;
    background: #1d1e1f;
    &_info {
      position: absolute;
      left: 5px;
      top: 0;
      text-align: center;
      cursor: default;
      font-size: 15px;
      max-width: 500px;
      font-weight: bold;
      color: #fff;
      line-height: 40px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      i {
        margin-right: 8px;
        font-size: 20px;
      }
    }
    &_actions {
      position: absolute;
      top: 0;
      right: 5px;
      width: 500px;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      height: 40px;
    }
    &_btn {
      margin-left: 5px;
      width: 40px;
      height: 25px;
      line-height: 25px;
      text-align: center;
      cursor: pointer;
      background: #303640;
      transition: 0.2s;
      i {
        color: #fff;
      }
      &--active {
        background-color: #2681ff;
      }
      &--disabled {
        background-color: #2a2a2b;
      }
    }
  }
  .menu {
    position: relative;
    color:#bcc8d5;
    background-color: #212528;
    border-right: 3px solid #18181c;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    overflow: hidden;
    .menu_drag {
      position: absolute;
      top: 40px;
      right: 0;
      width: 3px;
      height: 100%;
      background-color: transparent;
      cursor:col-resize;
      z-index:1;
      &:hover {
        background-color: #2681ff;
      }
    }
    .menu_header {
      padding: 0 10px;
      -webkit-box-sizing: border-box;
      box-sizing: border-box;
      margin-bottom: 5px;
      line-height: 40px;
      height: 40px;
      width: 100%;
      text-align: center;
      font-size: 13px;
      background-color: #2a2a2b;
      border-bottom: 1px solid #18181c;
      color:#fff;
      z-index:1;
      .head_box {
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        -webkit-box-pack: justify;
        -ms-flex-pack: justify;
        justify-content:space-between;
        display: -webkit-box;
        display: -ms-flexbox;
        display:flex;
        .head_menu {
          display: -webkit-box;
          display: -ms-flexbox;
          display:flex
        }
      }
    }
    .menu_content {
      margin-top: 0px;
      height: calc(100% - 90px);
      -webkit-box-sizing: border-box;
      box-sizing:border-box
    }
  }
  .config {
    position: relative;
    color:#bcc8d5;
    background-color: #212528;
    border-left: 3px solid #18181c;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    overflow: hidden;
    .config_drag {
      position: absolute;
      top: 40px;
      left: 0;
      width: 3px;
      height: 100%;
      background-color: transparent;
      cursor:col-resize;
      z-index:1;
      &:hover {
        background-color: #2681ff;
      }
    }
    .config_header {
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      -webkit-box-pack: justify;
      -ms-flex-pack: justify;
      justify-content:center;
      display: -webkit-box;
      display: -ms-flexbox;
      display:flex;
      width: 100%;
      background-color: #2a2a2b;
      border-bottom: 1px solid #18181c;
      //el-tabs
      .config-tabs {
        height: 40px;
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
    }
    .config_content {
      margin-top: 0px;
      height: calc(100% - 90px);
      -webkit-box-sizing: border-box;
      box-sizing:border-box
    }
  }
  .workspace {
    padding: 0px;
    overflow: hidden;
    .section {
      position:relative;
      height: 100%;
      background-color: #202023;
      background-image: linear-gradient(#202023 20px, transparent 0),
      linear-gradient(90deg, transparent 20px, #86909c 0);
      background-size:
          21px 21px,
          21px 21px;
    }
  }

}
</style>
<style>
.head_btn {
  box-shadow: inset 0 0 0 1px rgb(255 235 235), 0 0 0 1px #181818;
}
</style>
<style lang="scss">

</style>