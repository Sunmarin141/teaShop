<script setup>
import MyHeader from './MyHeader.vue';
</script>

<template>
  
    <div class="app">
      <MyHeader/>
  <router-view></router-view>
  
  </div>

</template>

<style>

*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'HandsetSansUI';
}

@font-face{
  font-family: 'HandsetSansUI';
  src: url('fonts/HandsetSansUI.otf');
  font-style: normal;

}

@font-face{
  font-family: 'HandsetSansUI-bold';
  src: url('fonts/HandsetSansUI-bold.otf');
  font-style: normal;

}

.body{
  background-color: #3c4a59;
  height: 100vh;
}

</style>
