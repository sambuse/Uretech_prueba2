import { createRouter, createWebHistory } from 'vue-router'
/* import Home from '../views/Home.vue'
import About from '../views/About.vue' */
import Inicio from '../views/Inicio.vue'
import QuienesSomos from '../views/QuienesSomos.vue'
import Productos from '../views/Productos.vue'
import Contacto from '../views/Contacto.vue'
const routes = [
//   { path: '/', name: 'Home', component: Home },
//   { path: '/about', name: 'About', component: About },
  { path: '/inicio', component: Inicio },
  { path: '/quienes-somos', component: QuienesSomos },
  { path: '/productos', component: Productos },
  { path: '/contacto', component: Contacto }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router






