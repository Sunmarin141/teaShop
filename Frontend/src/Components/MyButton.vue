<template>
    <button class="btn">{{ textButton }}</button>
  </template>
  
  <script setup>
  defineProps({
    textButton: String
  })
  </script>
  
  <style scoped>
  .btn {
    padding: 8px 16px;
    background-color: #8B4513; /* коричневый */
    color: #fff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.2s, transform 0.1s;
  }
  
  .btn:hover {
    background-color: #73401b; /* чуть темнее на hover */
    transform: translateY(-1px);
  }
  
  .btn:active {
    transform: translateY(0);
  }
  </style>
  