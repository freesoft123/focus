<!-- 自定义组件配置 -->
<template>
  <el-scrollbar>
    <div style="margin: 10px;">
      <template v-if="activeTab==0">
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <el-form-item label="名称">
            <el-input @click="handleCopyName"
                      v-model="activeObj.name"
                      readonly>
            </el-input>
          </el-form-item>
          <el-form-item label="配置">
            <monaco-editor v-model="configure"
                           :options="monacoOption"
                           :height="180"></monaco-editor>
          </el-form-item>
          <el-form-item label="位置">
            <div class="flex">
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.left"></el-input-number>
              &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.top"></el-input-number>
            </div>
          </el-form-item>
          <el-form-item label="尺寸">
            <div class="flex">
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.width"></el-input-number>
              &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
              <el-input-number controls-position="right" style="width:calc(50% - 15px);"
                               v-model="activeComponent.height"></el-input-number>
            </div>
          </el-form-item>
          <el-form-item label="进入动画">
            <div class="flex">
              <el-select   filterable
                           allow-create
                           :teleported="false"
                           v-model="activeComponent.animated"
                           style="width:calc(50% - 20px);">
                <el-option
                    v-for="item in animatedOption"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                />
              </el-select>
              <div style="width:calc(50% - 20px);">
                <a href="https://www.dowebok.com/demo/2014/98/"
                   target="_blank">查看动画类型</a>
              </div>
            </div>
          </el-form-item>
          <el-form-item label="字体">
            <el-input v-model="activeComponent.fontFamily"
                      placeholder="输入字体库的url">
            </el-input>
          </el-form-item>
          <el-form-item label="透视">
            <el-slider v-model="activeComponent.perspective"
                       :max="1000"
                       :min="0"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="透明度">
            <el-slider :step="0.1"
                       v-model="activeComponent.opacity"
                       :max="1"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="缩放">
            <el-slider v-model="activeComponent.scale"
                       :min="0.1"
                       :max="10"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="X旋转度">
            <el-slider v-model="activeComponent.rotateX"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="Y旋转度">
            <el-slider v-model="activeComponent.rotateY"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
          <el-form-item label="Z旋转度">
            <el-slider v-model="activeComponent.rotateZ"
                       :min="-360"
                       :max="360"
                       size="small"></el-slider>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==1">
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <el-form-item label="组件列表">
            <el-select   filterable
                         allow-create
                         placeholder="请选择组件"
                         :teleported="false"
                         v-model="activeObj.url"
                         style="width: 100%"
                         @change="handleSelectChange">
              <el-option
                  v-for="(item,index) in com_select"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="组件预览">
            <div class="preview">
              <div class="premask"></div>
              <component :is="remote" v-if="remote" style="max-width: 98%;max-height: 98%"/>
            </div>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==2">

      </template>
      <template v-else-if="activeTab==3">

      </template>
    </div>
  </el-scrollbar>
</template>

<script>
import MonacoEditor from '@dangojs/vue3-monaco';
import beautifier from '@/assets/js/utils/json-beautifier';
import httpRequest from "@/assets/js/axios/axios";
import { markRaw } from 'vue';
import * as Vue from 'vue';
import { defineAsyncComponent } from 'vue'
import { loadModule } from 'vue3-sfc-loader/dist/vue3-sfc-loader.js';
export default {
  name: "myComponentOption",
  inject: ["contain"],
  data () {
    return {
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
      animatedOption: ['flash', 'pulse', 'rubberBand', 'shake', 'swing', 'tada', 'wobble',
                       'bounce', 'bounceIn', 'bounceInDown', 'bounceInLeft', 'bounceInRight', 'bounceInUp',
                       'fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInDownBig', 'fadeInLeft', 'fadeInLeftBig', 'fadeInRight', 'fadeInRightBig', 'fadeInUpBig',
                       'flip', 'flipInX', 'flipInY', 'lightSpeedIn',
                       'rotateIn', 'rotateInDownLeft', 'rotateInDownRight', 'rotateInUpLeft', 'rotateInUpRight',
                       'slideInDown', 'slideInLeft', 'slideInRight', 'hinge', 'rollIn'].map(ele => { return { label: ele, value: ele } }),
      //组件列表
      comList: [],
      remote: null,
    }
  },
  components: { MonacoEditor },
  created () {
    this.initComList();
  },
  computed: {
    activeTab() {
      return this.contain.activeTab;
    },
    configure() {
      return beautifier(this.contain.activeObj);
    },
    configureData() {
      return beautifier(this.contain.activeObj.data);
    },
    activeObj () {
      return this.contain.activeObj || {}
    },
    activeComponent () {
      return this.contain.activeObj.component || {}
    },
    activeOption () {
      return this.contain.activeObj.option || {}
    },
    com_select () {
      return this.comList.map(ele => { return { label: ele.name, value: ele.path } });
    }
  },
  methods:{
    initComList() {
      const params = {
        search: '',
        current: 1,
        size: 10000
      }
      httpRequest({
        url: '/com/list',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        if (data.total == 0) {
          this.comList = [];
        } else {
          this.comList = data.records;
        }
      }).catch(err => {
        console.log(err);
      });
      this.load(this.activeObj.url);
    },
    handleCopyIndex () {
      if('clipboard' in navigator) {
        navigator.clipboard
            .writeText(this.activeObj.index)
            .then(() => {
              this.$message.success('复制成功!')
            }).catch(() => {
          this.$message.error('复制失败!')
        });
      } else {
        new Promise((res,rej) => {
          let textArea = document.createElement('textarea');
          document.body.appendChild(textArea);
          textArea.value = this.activeObj.index;
          textArea.focus();
          textArea.select();
          document.execCommand('copy') ? res({}) : rej();
          textArea.remove();
        }).then(() => {
          this.$message.success('复制成功!')
        }).catch(() => {
          this.$message.error('复制失败!')
        });
      }
    },
    handleCopyName () {
      if('clipboard' in navigator) {
        navigator.clipboard
            .writeText(this.activeObj.name)
            .then(() => {
              this.$message.success('复制成功!')
            }).catch(() => {
          this.$message.error('复制失败!')
        });
      } else {
        new Promise((res,rej) => {
          let textArea = document.createElement('textarea');
          document.body.appendChild(textArea);
          textArea.value = this.activeObj.name;
          textArea.focus();
          textArea.select();
          document.execCommand('copy') ? res({}) : rej();
          textArea.remove();
        }).then(() => {
          this.$message.success('复制成功!')
        }).catch(() => {
          this.$message.error('复制失败!')
        });
      }
    },
    handleSelectChange () {
      this.load(this.activeObj.url);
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
:deep(.el-form-item__label) {
  color: #bcc8d5;
}
.flex {
  text-align: center;
  width: 100%;
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  gap: 5px;
}
.preview {
  height: 300px;
  width: 100%;
  display: -webkit-box;
  display: -ms-flexbox;
  display: -webkit-flex;
  display:flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  overflow: hidden;
  background-color: #36373b;
}
.premask {
  position: absolute;
  height: 300px;
  width: 100%;
  background: transparent;
  z-index: 100;
}
</style>