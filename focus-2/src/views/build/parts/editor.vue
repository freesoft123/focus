<template>
  <el-dialog :title="monacoTitle"
             width="50%"
             v-model="show"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-divider class="divider" />
    <div class="monaco-btn">
      <el-button size="small"
                 :type="editorCanUndo ? 'primary': 'Info'"
                 @click="handleUndo">&nbsp;&nbsp;撤销&nbsp;&nbsp;</el-button>
      <el-button size="small"
                 :type="editorCanRedo ? 'primary': 'Info'"
                 @click="handleRedo">&nbsp;&nbsp;重做&nbsp;&nbsp;</el-button>
      <el-button size="small"
                 type="primary"
                 style="margin-right: 12px;"
                 @click="handleSubmit">&nbsp;&nbsp;执行&nbsp;&nbsp;</el-button>
      <el-button size="small"
                 type="primary"
                 style="margin-left: auto;"
                 @click="show = false">&nbsp;&nbsp;取消&nbsp;&nbsp;</el-button>
    </div>
    <monaco-editor :modelValue="monacoValue"
                   :options="monacoOption"
                   :height="300"
                   @editorDidMount="handleEditorDidMount"
                   @update:modelValue="handleUpdateModelValue">
    </monaco-editor>
  </el-dialog>
</template>

<script>
import MonacoEditor from '@dangojs/vue3-monaco';
import beautifier from '@/assets/js/utils/json-beautifier';
const { funEval } = require("@/assets/js/utils/utils");

let monacoInstance;
export default {
  name: "editorDialog",
  inject: ["contain"],
  data () {
    return {
      show: false,
      monacoTitle: "编辑器",
      monacoValue: "",
      editedVariable: '',
      editorCanUndo: false,
      editorCanRedo: false,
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
      }
    }
  },
  components: { MonacoEditor },
  methods: {
    handleShow (title, variable) {
      this.show = true;
      this.editorCanUndo = false;
      this.editorCanRedo = false;
      this.monacoTitle = "编辑 - " + title;
      this.editedVariable = variable;
      if (['data','requestHeader','requestParams','requestData','mqttConfig'].includes(this.editedVariable)) {
        this.monacoValue = beautifier(this.contain.activeObj[this.editedVariable]);//对象转化成字符串
      } else if (['Click','DblClick','MouseEnter','MouseLeave'].includes(this.editedVariable)) {
        this.monacoValue = this.contain.activeObj.component[this.editedVariable];//字符串直接赋值
      } else
      {
        this.monacoValue = this.contain.activeObj[this.editedVariable];//字符串直接赋值
      }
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
    handleSubmit () {
      let editedValue = monacoInstance.getValue();
      if ( ['data','requestHeader','requestParams','requestData','mqttConfig'].includes(this.editedVariable)) {
        this.contain.activeObj[this.editedVariable] = funEval(editedValue);
      } else if (['Click','DblClick','MouseEnter','MouseLeave'].includes(this.editedVariable)) {
        this.contain.activeObj.component[this.editedVariable] = editedValue;//字符串直接赋值
      } else {
        this.contain.activeObj[this.editedVariable] = editedValue;
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.divider {
  margin-top: -10px;
}
.monaco-btn {
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: start;
  align-items: center;
  margin-top: -10px;
  margin-bottom: 10px;
}
</style>