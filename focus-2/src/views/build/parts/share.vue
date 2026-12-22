<template>
  <el-dialog title="分享大屏"
             v-model="show"
             width="40%"
             :close-on-click-modal="false"
             append-to-body
             destroy-on-close
             draggable>
    <el-form label-width="65px"
             label-position="left"
             size="small"
             class="widget_info">
      <el-form-item label="大屏名称">
        <el-input v-model="title"
                  readonly>
        </el-input>
      </el-form-item>
      <el-form-item label="大屏链接">
        <el-input v-model="url"
                  readonly>
        </el-input>
        <a @click="handleCopy" style="color:#fdfdfd;cursor:pointer">复制链接</a>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="small" @click="show = false"> &nbsp;&nbsp;取消&nbsp;&nbsp; </el-button>
        <el-button size="small"
                   :loading="loading"
                   type="primary"
                   @click="handleSubmit"> &nbsp;&nbsp;分享&nbsp;&nbsp; </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import httpRequest from "@/assets/js/axios/axios";
export default {
  name: 'shareDlg',
  inject: ["contain"],
  data () {
    return {
      show: false,
      loading:false,
      title: '',
      status: 0,
      url: ''
    }
  },
  methods: {
    handleShow () {
      this.show = true;
      let screenInfo = this.contain.screenInfo;
      this.title = screenInfo.title;
      this.status = screenInfo.status;
      this.url = location.origin + '/view/' + this.$route.params.category + '/' + screenInfo.id + '-' + screenInfo.title;
    },
    handleCopy () {
      if('clipboard' in navigator) {
        navigator.clipboard
            .writeText(this.url)
            .then(() => {
              this.$message.success('复制成功!')
            }).catch(() => {
          this.$message.error('复制失败!')
        });
      } else {
        new Promise((res,rej) => {
          let textArea = document.createElement('textarea');
          document.body.appendChild(textArea);
          textArea.value = this.url;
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
    handleSubmit () {
      let screenInfo = this.contain.screenInfo;
      let params = {
        screenCategory: this.$route.params.category,
      }
      if (screenInfo.id == 0) {
        alert('请先保存大屏!')
      } else {
        this.loading = true;
        screenInfo.status = 1;
        httpRequest({
          url: '/screen/status',
          method: 'post',
          headers: { "Content-Type":"application/json" },
          data:screenInfo,
          params: params
        }).then(res => {
          const data = res.data;
          if (data.screenID == 0) {
            this.loading = false;
            this.$message.error('大屏分享失败!');
          } else {
            this.loading = false;
            this.$message.success('大屏分享成功!');
          }
        }).catch(err => {
          console.log(err);
          this.loading = false;
          this.$message.error('大屏分享失败!');
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-footer {
  display: -webkit-flex;
  display: -ms-flexbox;
  display:flex;
  justify-content: center;
  align-items: center;
}
</style>