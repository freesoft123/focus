<template>
  <vuedraggable v-show="type==1"
                ghost-class="ghost"
                class="menu_layer"
                :group="{ name: 'layer' }"
                :list="widgets"
                item-key="index"
                :animation="300">
    <template #item="{ element,index }">
      <div :key="index"
           @click.stop="handleSetActive(element)"
           :class="['layer_item',{'is-active':handleGetActive(element)}]">
        <span class="layer_icon">
          <i :class="element.icon" />
        </span>
        <span class="layer_label"> {{element.name}}</span>
      </div>
    </template>
  </vuedraggable>
</template>

<script>
import vuedraggable from "vuedraggable"
export default {
  name: "menuLayer",
  inject: ["contain"],
  provide () {
    return {
      contain: this.contain
    };
  },
  props: {
    type: {
      type: Number,
      default: 0,
    }
  },
  components:{
    vuedraggable
  },
  data () {
    return {

    }
  },
  computed: {
    widgets() {
      return this.contain.nav;
    },
  },
  methods: {
    handleGetActive (item) {
      return this.contain.active.includes(item.index);
    },
    handleSetActive (item) {
      this.contain.selectNav(item.index);
    },
  }
}
</script>

<style lang='scss' scoped>
.menu_layer{
  .layer_item {
    width: calc(100% - 3px);
    margin-bottom: 8px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    border-radius: 5px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    padding: 5px 5px;
    position: relative;
    background: #313132;
    color: #fff;
    cursor: pointer;
    border: 1px solid #313132;
    -webkit-box-flex: 0;
    -ms-flex: none;
    flex: none;
    font-size:12px;
    &.is-active {
      border: 1px solid #CDD0D6;
      background-color: rgba(47,63,98, 0.6);
      &:hover {
        background: #2f3f62;
        cursor:pointer
      }
    }
    &.is-over {
      background: #2f3f62;
      cursor:pointer
    }
    &:hover {
      background: #2f3f62;
      cursor:pointer
    }
  }
  .layer_icon{
    color: #409eff;
    margin-left: 20px;
    margin-right: 8px;
    width: 50px;
    min-width: 50px;
    height: 30px;
    line-height: 30px;
    text-align: center;
    display: block;
    background-color: #1b2127;
    border: 1px solid #373739;
    border-radius:5px
  }
  .layer_label{
    width: calc(100% - 100px);
    overflow:hidden
  }
}

</style>