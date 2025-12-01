import App from './App.vue'
import { createApp, type Component } from 'vue'
import components from './components/UI';

const app = createApp(App)
components.forEach((component: { name: string, component: Component}) => {
    app.component(component.name, component)
});
app.mount('#app')