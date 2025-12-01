<template lang="">
    <div class="app">
        <form action="" class="formTable" @submit.prevent>
            <h4>Create</h4>
            <my-input id="nameInput"
                type="text"
                placeholder="title" 
                v-model='post.title'
            />
            <my-input id="bodyInput"
                type="text" 
                placeholder="Description" 
                v-model='post.body'
            />
            <my-button class="btn" @click="createPost">CreatePost</my-button>
        </form>
    </div>
</template>
<script>
import MyButton from './UI/MyButton.vue';

export default {
    data() {
        return {
            post: {
                title: '',
                body: '',
            }
        }
    },
    methods: {
        createPost() {
            this.post.id = Date.now();
            this.$emit('create', this.post)
            this.post = {
                title: '',
                body: '',
            }
        }
    }
}
</script>
<style scoped>
.formTable {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 50%;
    gap: 10px;
}

.input {
    width: 100%;
    border: 2px solid gray;
    padding: 5px;
}

.btn {
    align-self: flex-end;
}

.app {
    justify-items: center;

}
</style>