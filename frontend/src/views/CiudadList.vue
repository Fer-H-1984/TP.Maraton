<template>
  <div class="container mx-auto px-4 py-8 max-w-6xl">
    <div class="mb-4">
      <button @click="$router.push('/')" class="text-blue-600 hover:text-blue-800 font-medium flex items-center">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        Volver al Inicio
      </button>
    </div>

    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">Listado de Ciudades</h1>
      <button
        @click="$router.push('/ciudades/nueva')"
        class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
      >
        + Nueva Ciudad
      </button>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p class="mt-4 text-gray-600">Cargando ciudades...</p>
    </div>

    <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
      {{ error }}
    </div>

    <div v-else-if="ciudades.length === 0" class="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg text-center">
      <p class="text-lg">No hay ciudades registradas</p>
    </div>

    <div v-else class="bg-white rounded-lg shadow-md overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="ciudad in ciudades" :key="ciudad.id" class="hover:bg-gray-50 transition">
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ ciudad.id }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ ciudad.nombre }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <button @click="editCiudad(ciudad.id)" class="text-blue-600 hover:text-blue-900 font-medium mr-4">Editar</button>
              <button @click="deleteCiudad(ciudad.id)" class="text-red-600 hover:text-red-900 font-medium">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

interface Ciudad {
  id: number
  nombre: string
}

const router = useRouter()
const ciudades = ref<Ciudad[]>([])
const loading = ref(false)
const error = ref('')

const fetchCiudades = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await api.get('/ciudad')
    ciudades.value = response.data
  } catch (err: any) {
    error.value = 'Error al cargar ciudades'
  } finally {
    loading.value = false
  }
}

const editCiudad = (id: number) => {
  router.push(`/ciudades/editar/${id}`)
}

const deleteCiudad = async (id: number) => {
  if (!confirm('¿Estás seguro de eliminar esta ciudad?')) return
  try {
    await api.delete(`/ciudad/${id}`)
    await fetchCiudades()
  } catch (err: any) {
    alert('Error al eliminar')
  }
}

onMounted(() => {
  fetchCiudades()
})
</script>