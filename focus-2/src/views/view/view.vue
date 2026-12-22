<template>
  <div class="views"
       :style="viewStyle">
    <container ref="container"></container>
  </div>
</template>
<script>
import container from "./parts/container";
import httpRequest from "@/assets/js/axios/axios";
export default {
  name:'toView',
  provide () {
    return {
      contain: this
    };
  },
  data () {
    return {
      width: document.body.clientWidth,
      height: document.body.clientHeight,
      config: {},
      nav: []
    }
  },
  created () {
    this.initData();
  },
  components: {
    container
  },
  computed: {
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
    viewStyle () {
      return {
        width: this.width,
        height: this.height
      }
    }
  },
  methods: {
    //初始化数据
    initData () {
      let screenID = this.$route.params.id;
      if (screenID) {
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
            let { config,component } = data;
            let configRES = JSON.parse(config);
            let componentRES = JSON.parse(component);
            this.config = configRES;
            this.nav = componentRES;
            this.$refs.container.$refs.loading.hide();
          }).catch(err => {
            this.$refs.container.$refs.loading.hide();
            console.log(err);
          });
        })
      }
    },
  }
}
</script>
<style>
.views {
  overflow:hidden
}
</style>