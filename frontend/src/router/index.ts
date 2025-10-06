import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import Home from '../views/Home.vue'
import CiudadList from '../views/CiudadList.vue'
import CiudadForm from '../views/CiudadForm.vue'
import AtletaList from '../views/AtletaList.vue'
import AtletaForm from '../views/AtletaForm.vue'

const routes: Array<RouteRecordRaw> = [
  { path: '/', component: Home },
  { path: '/ciudades', component: CiudadList },
  { path: '/ciudades/nueva', component: CiudadForm },
  { path: '/ciudades/editar/:id', component: CiudadForm },
  { path: '/atletas', component: AtletaList },
  { path: '/atletas/nuevo', component: AtletaForm },
  { path: '/atletas/editar/:id', component: AtletaForm },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router