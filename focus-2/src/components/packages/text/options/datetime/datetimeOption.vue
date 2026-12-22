<!-- 实时时间配置 -->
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
          <el-form-item label="字体风格">
            <el-select   filterable
                         allow-create
                         :teleported="false"
                         v-model="activeOption['font-style']">
              <el-option
                  v-for="item in textFontStyleOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="字体大小">
            <el-select   filterable
                         allow-create
                         :teleported="false"
                         v-model="activeOption['font-size']">
              <el-option
                  v-for="item in textFontSizeOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="字体粗细">
            <el-select   filterable
                         allow-create
                         :teleported="false"
                         v-model="activeOption['font-weight']">
              <el-option
                  v-for="item in textFontWeightOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="字体颜色">
            <el-input clearable placeholder="请选择字体颜色"
                      v-model="activeOption['color']">
              <template #append>
                <el-color-picker show-alpha color-format="rgb" v-model="activeOption['color']" />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="背景颜色">
            <el-input clearable placeholder="请选择字体颜色"
                      v-model="activeOption['background-color']">
              <template #append>
                <el-color-picker show-alpha color-format="rgb" v-model="activeOption['background-color']" />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item label="时间格式">
            <el-select   filterable
                         allow-create
                         :teleported="false"
                         v-model="activeComponent.format">
              <el-option
                  v-for="item in dateFormatOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
              />
            </el-select>
          </el-form-item>
        </el-form>
      </template>
      <template v-else-if="activeTab==2">

      </template>
      <template v-else-if="activeTab==3">
        <el-form label-width="65px"
                 label-position="left"
                 size="small">
          <el-form-item label="鼠标单击">
            <monaco-editor :modelValue="activeComponent.Click"
                           :options="monacoOption"
                           :height="150"
                           @update:modelValue="handleUpdateClick"
                           @editorDidMount="handleEditorDidMount">
            </monaco-editor>
          </el-form-item>
          <el-form-item label="鼠标双击">
            <monaco-editor :modelValue="activeComponent.DblClick"
                           :options="monacoOption"
                           :height="150"
                           @update:modelValue="handleUpdateDblClick"
                           @editorDidMount="handleEditorDidMount">
            </monaco-editor>
          </el-form-item>
          <el-form-item label="鼠标移入">
            <monaco-editor :modelValue="activeComponent.MouseEnter"
                           :options="monacoOption"
                           :height="150"
                           @update:modelValue="handleUpdateMouseEnter"
                           @editorDidMount="handleEditorDidMount">
            </monaco-editor>
          </el-form-item>
          <el-form-item label="鼠标移出">
            <monaco-editor :modelValue="activeComponent.MouseLeave"
                           :options="monacoOption"
                           :height="150"
                           @update:modelValue="handleUpdateMouseLeave"
                           @editorDidMount="handleEditorDidMount">
            </monaco-editor>
          </el-form-item>
        </el-form>
      </template>
    </div>
  </el-scrollbar>
</template>

<script>
import { uuid, funEval } from '@/assets/js/utils/utils';
import MonacoEditor from '@dangojs/vue3-monaco';
import beautifier from '@/assets/js/utils/json-beautifier';
//import sqlbeautifier from '@/assets/js/utils/sql-beautifier';
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: "datetimeOption",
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
      dbList: [],//数据库列表
      animatedOption: ['flash', 'pulse', 'rubberBand', 'shake', 'swing', 'tada', 'wobble',
                       'bounce', 'bounceIn', 'bounceInDown', 'bounceInLeft', 'bounceInRight', 'bounceInUp',
                       'fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInDownBig', 'fadeInLeft', 'fadeInLeftBig', 'fadeInRight', 'fadeInRightBig', 'fadeInUpBig',
                       'flip', 'flipInX', 'flipInY', 'lightSpeedIn',
                       'rotateIn', 'rotateInDownLeft', 'rotateInDownRight', 'rotateInUpLeft', 'rotateInUpRight',
                       'slideInDown', 'slideInLeft', 'slideInRight', 'hinge', 'rollIn'].map(ele => { return { label: ele, value: ele } }),
      dataTypeOption: [{ label: '静态数据', value: 0 }, { label: 'API接口数据', value: 1 }, { label: 'SQL数据库数据', value: 2 }, { label: 'WebScoket数据', value: 3 }, { label: 'MQTT数据', value: 4 }],
      requestMethodOption: [{ label: 'GET', value: 'get' }, { label: 'DELETE', value: 'delete' }, { label: 'POST', value: 'post' }, { label: 'PUT', value: 'put' }],
      textFontSizeOption: ['xx-small', 'x-small', 'small', 'medium', 'large', 'x-large', 'xx-large', '10px', '12px', '14px', '16px', '18px', '20px', '22px', '24px', '26px', '28px', '30px', '32px','34px', '36px', '38px', '40px', '42px', '44px', '46px', '48px', '50px', '52px', '54px', '56px', '58px', '60px', '62px', '64px', '66px', '68px', '70px', '72px'].map(ele => { return { label: ele, value: ele } }),
      textFontStyleOption: ['normal', 'italic', 'oblique', 'inherit'].map(ele => { return { label: ele, value: ele } }),
      textFontWeightOption: ['normal', 'bold', 'bolder', 'lighter', 'inherit', '100', '200', '300', '400', '500', '600', '700', '800', '900'].map(ele => { return { label: ele, value: ele } }),
      dateFormatOption:[{ label: '日期', value: 'YYYY-MM-DD' }, { label: '日期+时分', value: 'YYYY-MM-DD hh:mm' }, { label: '日期+时分秒', value: 'YYYY-MM-DD hh:mm:ss' }, { label: '时分秒', value: 'hh:mm:ss' }, { label: '时分', value: 'hh:mm' }, { label: '星期', value: 'dddd' }]
    }
  },
  components: { MonacoEditor },
  created () {
    this.initDbList();
  },
  computed: {
    activeTab() {
      return this.contain.activeTab;
    },
    configure() {
      return beautifier(this.contain.activeObj);
    },
    configureFilter() {
      return this.contain.activeObj.dataFilter;
    },
    configureData() {
      return beautifier(this.contain.activeObj.data);
    },
    requestHeader() {
      return beautifier(this.contain.activeObj.requestHeader);
    },
    requestParams() {
      return beautifier(this.contain.activeObj.requestParams);
    },
    requestData() {
      return beautifier(this.contain.activeObj.requestData);
    },
    requestConfig() {
      return beautifier(this.contain.activeObj.mqttConfig);
    },
    sqlQuery() {
      return this.contain.activeObj.sqlQuery;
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
    dataSourceOption () {
      return this.dbList.map(ele => { return { label: ele, value: ele } });
    },
    isStatic () {
      return this.contain.activeObj.dataType == 0;
    },
    isApi () {
      return this.contain.activeObj.dataType == 1;
    },
    isSql () {
      return this.contain.activeObj.dataType == 2;
    },
    isWs () {
      return this.contain.activeObj.dataType === 3;
    },
    isMqtt () {
      return this.contain.activeObj.dataType == 4;
    },
    isApiSqlWs () {
      return this.contain.activeObj.dataType == 1 || this.contain.activeObj.dataType == 2 || this.contain.activeObj.dataType === 3;
    },
    isGetDelete () {
      return  ['get', 'delete'].includes(this.contain.activeObj.requestMethod);
    },
    isPostPut () {
      return  ['post', 'put'].includes(this.contain.activeObj.requestMethod);
    }
  },
  methods: {
    initDbList() {
      httpRequest({
        url: '/getDbName',
        method: 'get'
      }).then(res => {
        const data = res.data;
        this.dbList = data;
      }).catch(err => {
        console.log(err);
      });
    },
    handleSelectChange() {
      const params = {
        dbName: this.contain.activeObj.dbName
      }
      httpRequest({
        url: '/getDbInfoByName',
        method: 'get',
        params: params
      }).then(res => {
        const data = res.data;
        this.contain.activeObj.dbInfo = data;
      }).catch(err => {
        console.log(err);
      });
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
    handleEditorDidMount(editorInstance) {
      if (this.contain.editorInstanceMap.size >= this.contain.editorInstanceNum) {
        // 清理最早的编辑器
        const firstKey = this.contain.editorInstanceMap.keys().next().value;
        this.contain.editorInstanceMap.get(firstKey).remove();
        this.contain.editorInstanceMap.delete(firstKey);
      }
      const editorInstanceKey = uuid();
      this.contain.editorInstanceMap.set(editorInstanceKey, editorInstance);
    },
    handleUpdateData( value ) {
      this.contain.activeObj.data = funEval(value);
    },
    handleUpdateFilter( value ) {
      this.contain.activeObj.dataFilter = value;
    },
    handleUpdateClick( value ) {
      this.contain.activeObj.component.Click = value;
    },
    handleUpdateDblClick( value ) {
      this.contain.activeObj.component.DblClick = value;
    },
    handleUpdateMouseEnter( value ) {
      this.contain.activeObj.component.MouseEnter = value;
    },
    handleUpdateMouseLeave( value ) {
      this.contain.activeObj.component.MouseLeave = value;
    },
    handleUpdateRequestParams( value ) {
      this.contain.activeObj.requestParams = funEval(value);
    },
    handleUpdateRequestHeader( value ) {
      this.contain.activeObj.requestHeader = funEval(value);
    },
    handleUpdateRequestData( value ) {
      this.contain.activeObj.requestData = funEval(value);
    },
    handleUpdateSqlQuery( value ) {
      this.contain.activeObj.sqlQuery = value;
    },
    handleUpdateRequestConfig( value ) {
      this.contain.activeObj.mqttConfig = funEval(value);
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
</style>