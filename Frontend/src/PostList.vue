<script setup>
import axios from 'axios';
import PostItem from './Components/PostItem.vue';
import { onMounted, ref } from 'vue';

const posts = ref([]);

async function getPosts(){
    try{
        const response = await axios.get('http://localhost:8000/api/posts');
        posts.value = response.data;
    }catch(error){
        console.log(error.message);
    }
}
    onMounted(()=>{
        getPosts();
    });

</script>

<template>
    <div class="post-list">
        <h1>Каталог</h1>
        <div class="container">
            <PostItem v-for="post in posts" :key="post.id" :title="post.title" :sort="post.sort" :price="post.price"/>
            <PostItem v-for="post in posts" :key="post.id" :title="post.title" :sort="post.sort" :price="post.price"/>
            <PostItem v-for="post in posts" :key="post.id" :title="post.title" :sort="post.sort" :price="post.price"/>
            <PostItem v-for="post in posts" :key="post.id" :title="post.title" :sort="post.sort" :price="post.price"/>
       
        </div>
    </div>

</template>

<style scoped>
*{
    padding: 0;
    margin: 0;
    box-sizing: 0;
}
h1{
    text-align: center;
}
.container{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    width: 80vw;
    padding: 10px;
    border-radius: 10px;
    background: #755c48;
    margin: 0 auto;
}

.post-list{
    padding-top:20px ;
}

</style>
