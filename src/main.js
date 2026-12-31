import { createApp } from 'vue'
import App from './App.vue'
import AnimatedCharacter from 'tumble-character'

createApp(App).mount('#app')
AnimatedCharacter.create({ surfaces: '.mainView > *' })
