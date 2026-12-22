<template>
  <div class="top-com"
       v-show="type==0">
    <el-menu background-color="#212528"
             text-color="#fff"
             active-text-color="#2681ff"
             collapse-transition
             unique-opened
             @mousedown="contain.handleInitActive">
      <el-sub-menu :index="index+''"
                   v-for="(item,index) in baseList"
                   :key="index">
        <template #title>
          <i :class="item.icon" />
          <span style="margin-left: 5px">{{item.label}}</span>
        </template>
        <el-menu-item v-for="(citem,cindex) in item.children"
                      @click="handleAdd(citem,true)"
                      :key="cindex"
                      :index="`${index}-${cindex}`">
          <div class="usehove" draggable="true" @dragstart="handleDrag($event,citem)">
            <img :src="citem.img"
                 class="inside-img">
            <div class="right-text">{{citem.name}}</div>
          </div>
        </el-menu-item>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<script>
import { uuid, deepClone } from '@/assets/js/utils/utils'
import { baseList } from '@/assets/js/config/config'

export default {
  name:'menuWidgets',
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
  data () {
    return {
      baseList:baseList
    }
  },
  methods: {
    handleAdd (item, first = false) {
      let obj = deepClone(item);
      let index = uuid();
      obj.component.left = 0;
      obj.component.top = 0;
      obj.index = index;
      if (first) {
        this.contain.nav.unshift(obj);
      } else {
        this.contain.nav.push(obj);
      }
      setTimeout(() => this.contain.selectNav(index));
    },
    handleDrag(event,item){
      let obj = deepClone(item);
      let index = uuid();
      obj.component.left = 0;
      obj.component.top = 0;
      obj.index = index;
      var data = JSON.stringify(obj);
      var from = "menu-widgets";
      event.dataTransfer.setData("from", from);//标记拖拽源
      event.dataTransfer.setData("item", data);
    }
  }
}
</script>

<style lang='scss'>
.top-com {
  .el-menu {
    overflow: hidden;
    border-color: transparent;
    .el-sub-menu {
      .el-menu-item {
        height: 80px;
        line-height: 80px;
        font-size: 12px;
        .usehove {
          margin-left: -20px;
          .inside-img {
            width: 100px;
            height: 60px;
            vertical-align: middle;
            border: 2px solid transparent;
            -webkit-box-sizing: border-box;
            box-sizing: border-box;
            border-radius:5px;
            display:inline-block !important;
          }
          .right-text {
            margin-left: 8px;
            vertical-align: middle;
            color:#b1b1b1;
            display:inline-block !important;
          }
          &:hover{
            .inside-img {
              border-color:#CDD0D6
            }
            .right-text {
              color: #fff;
              font-weight:700
            }
          }
        }
      }
    }
  }
}

</style>