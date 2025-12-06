<template>
    <div>
        <span>{{ label }}</span>
        <input :type="type" :placeholder="placeholder">
    </div>
</template>

<script setup>
defineProps({
    placeholder: String,
    type:String,
    label:String,  
})
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

div {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

span {
  font-size: 14px;
  color: #4a4a4a; /* мягкий серый */
}

input {
  padding: 10px 12px;
  border: 1px solid #cfd6cf;       /* светло-серый */
  border-radius: 6px;
  background: #fff;                 /* белый */
  transition: 0.2s;
  font-size: 14px;
}

input:focus {
  border-color: #3ba776;            /* зелёный */
  box-shadow: 0 0 0 2px rgba(59, 167, 118, 0.2); 
  outline: none;
}

input::placeholder {
  color: #9a9a9a; /* серый для плейсхолдера */
}

</style>