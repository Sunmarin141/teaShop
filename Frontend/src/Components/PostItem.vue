<template>
  <div class="item">
    <div class="content">
      <h2 class="price">{{ price }} ₽</h2>
      <span class="sort">{{ sort }}</span>
      <h1 class="title">{{ title }}</h1>
      <div class="buttons">
        <button class="buy">Купить</button>
        <button class="cart">В корзину</button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  price: Number,
  sort: String,
  title: String,
})
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

.item {
  width: 180px;
  height: 280px;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  padding: 12px;
  margin-right: 12px;
  margin-bottom: 12px;
  transition: transform 0.2s;
}

.item:hover {
  transform: translateY(-4px);
}

.content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
}

.price {
  font-size: 16px;
  font-weight: 600;
  color: #8B4513; /* коричневый акцент */
}

.sort {
  font-size: 12px;
  color: #6c757d; /* мягкий серый */
}

.title {
  font-size: 14px;
  color: #212529;
  flex-grow: 1;
}

.buttons {
  display: flex;
  gap: 8px;
}

button {
  flex: 1;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: 0.2s;
}

button.buy {
  background-color: #8B4513; /* коричневый */
  color: #fff;
}

button.buy:hover {
  background-color: #73401b;
}

button.cart {
  background-color: #f0f0f0; /* светло-серый */
  color: #212529;
}

button.cart:hover {
  background-color: #e0e0e0;
}
</style>
