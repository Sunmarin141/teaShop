<template>
    <div class="app">
        <header>
            <h1> <RouterLink :to="{name:'home'}" class="home">Tea Name Company</RouterLink></h1>
            <div class="right">
                <span class="cart">🧺 Корзина</span>
                <RouterLink :to="{name:'login'}" class="account">Личный кабинет</RouterLink>
            </div>
        </header>
    </div>
</template>

<script setup>

</script>

<style scoped>
*{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
}
header{
    height: 10vh;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.home{
    color: rgb(25, 25, 25);
    text-decoration: none;
}

.app{
    width: 80vw;
    margin: 0 auto;
}

.right{
    display: flex;
    gap: 10px;
}

.cart{
    cursor: pointer;
    align-self: center;
}

.account{
    text-decoration: none;
    cursor: pointer;
    color: #6cc070;
    padding: 5px 10px;
    border: 1px #6cc070 solid;
    transition: 0.3s;
}

.account:hover{
    color: white;
    background-color: #4b994f;
}
</style>