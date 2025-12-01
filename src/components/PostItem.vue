<template>
    <div class="post" id="post.id">
        <div>
            <div><strong>Name</strong> {{ post.title }}</div>
            <div><strong>Description</strong> {{ post.body }}</div>
        </div>
        <my-button class="btn" @click="$emit('remove', post)">remove</my-button>
    </div>
</template>
<script>
import MyButton from './UI/MyButton.vue';

export default {
    props: {
        post: {
            type: Object,
            required: true,
        }
    },
}
</script>
<style scoped>
.post {
    display: flex;
    justify-content: space-between;
    border: 1px solid grey;
    margin-top: 5px;
    padding: 5px;
}
</style>