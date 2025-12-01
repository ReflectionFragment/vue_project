<template>
    <div class="app">
        <post-form @create='createPost' />
        <post-list :posts="posts" @remove='removePost' />
    </div>
    <my-test />
</template>
<script>
import PostForm from './components/PostForm.vue';
import PostList from './components/PostList.vue';

export default {
    components: {
        PostForm,
        PostList,
    },
    data() {
        return {
            posts: [
            ],
        }
    },
    methods: {
        createPost(post) {
            this.posts.push(post)
        },
        removePost(post) {
            console.log('this.posts', this.posts)
            console.log('posts', post)
            this.posts = this.posts.filter(p => p.id !== post.id)

        },
    }
}
</script>
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.app {
    padding: 20px;
}
</style>