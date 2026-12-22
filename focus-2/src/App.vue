<template>
  <div id="app">
    <router-view v-slot="{ Component }">
        <component :is="Component"></component>
    </router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
}
</script>

<style>
* {
  margin: 0;
  padding:0
}
#app, body, html {
  height:100%;
  overflow: hidden;
}
#app {
  background: #202023;
  overflow: hidden;
  font-family: Arial, Helvetica, sans-serif !important;
  -webkit-font-smoothing:antialiased
}
::-webkit-scrollbar {
  width: 7px;
  height:7px
}
::-webkit-scrollbar, ::-webkit-scrollbar-track-piece {
  background-color:transparent
}
::-webkit-scrollbar {
  width: 5px;
  height:5px
}
::-webkit-scrollbar-thumb {
  border-radius: 5px;
  background-color:rgba(144, 146, 152, .3)
}
</style>
