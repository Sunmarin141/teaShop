<template>
  <div class="login-form">
    <div class="container">
      <h1>Регистрация</h1>
      <span>Добро пожаловать!</span>
      <form action="">
        
        <MyInput placeholder="Иван" type="text" label="Введите ваше имя" />
        <MyInput placeholder="87774442211" type="text" label="Введите ваш телефон" />
        <MyInput placeholder="*****" type="password" label="Придумайте пароль" />
        <MyInput placeholder="*****" type="password" label="Повторите пароль" />
        <MyButton textButton="Зарегистрироваться" />
      </form>
      <RouterLink :to="{name:'login'}">У меня есть аккаунт</RouterLink>
    </div>
  </div>
</template>

<script setup>
import MyInput from './Components/MyInput.vue'
import MyButton from './Components/MyButton.vue'
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.login-form {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 40px 0;
  background: #fafafa; /* мягкий светлый фон */
}

.container {
  width: 100%;
  max-width: 360px;
  padding: 24px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.container h1 {
  font-size: 22px;
  font-weight: 600;
  color: #2d2d2d;
}

.container span {
  font-size: 14px;
  color: #6b6b6b;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}


</style>
