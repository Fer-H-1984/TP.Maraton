<template>
  <div class="container mx-auto px-4 py-8 max-w-7xl">
    <div class="mb-4">
      <button @click="$router.push('/')" class="text-blue-600 hover:text-blue-800 font-medium flex items-center">
        <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        Volver al Inicio
      </button>
    </div>

    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">Listado de Atletas</h1>
      <button @click="$router.push('/atletas/nuevo')" class="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200">
        + Nuevo Atleta
      </button>
    </div>

    <div class="bg-white rounded-lg shadow-md p-4 mb-6">
      <label class="block text-sm font-medium text-gray-700 mb-2">Filtrar por Ciudad</label>
      <select v-model="filtroIdCiudad" class="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
        <option value="">Todas las ciudades</option>
        <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">{{ ciudad.nombre }}</option>
      </select>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p class="mt-4 text-gray-600">Cargando atletas...</p>
    </div>

    <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{{ error }}</div>

    <div v-else-if="atletasFiltrados.length === 0" class="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg text-center">
      <p class="text-lg">No hay atletas registrados</p>
    </div>

    <div v-else class="bg-white rounded-lg shadow-md overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posición</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DNI</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tiempo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ciudad</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="atleta in atletasFiltrados" :key="atleta.id" class="hover:bg-gray-50 transition" :class="getPodioClass(atleta.posicion)">
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="font-bold text-lg" :class="getPosicionColor(atleta.posicion)">
                {{ getPosicionMedalla(atleta.posicion) }} {{ atleta.posicion }}°
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ atleta.nombre }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{{ atleta.dni }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ atleta.tiempo }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ atleta.ciudad }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <button @click="editAtleta(atleta.id)" class="text-blue-600 hover:text-blue-900 font-medium mr-4">Editar</button>
              <button @click="deleteAtleta(atleta.id)" class="text-red-600 hover:text-red-900 font-medium">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

interface Atleta {
  id: number
  nombre: string
  dni: number
  tiempo: string
  posicion: number
  ciudad: string
}

interface Ciudad {
  id: number
  nombre: string
}

const router = useRouter()
const atletas = ref<Atleta[]>([])
const ciudades = ref<Ciudad[]>([])
const filtroIdCiudad = ref('')
const loading = ref(false)
const error = ref('')

const atletasFiltrados = computed(() => {
  if (!filtroIdCiudad.value) return atletas.value
  const nombreCiudad = ciudades.value.find(c => c.id === Number(filtroIdCiudad.value))?.nombre
  return atletas.value.filter(a => a.ciudad === nombreCiudad)
})

const getPodioClass = (pos: number) => {
  if (pos === 1) return 'bg-yellow-50'
  if (pos === 2) return 'bg-gray-50'
  if (pos === 3) return 'bg-orange-50'
  return ''
}

const getPosicionColor = (pos: number) => {
  if (pos === 1) return 'text-yellow-600'
  if (pos === 2) return 'text-gray-600'
  if (pos === 3) return 'text-orange-600'
  return 'text-gray-800'
}

const getPosicionMedalla = (pos: number) => {
  if (pos === 1) return '🥇'
  if (pos === 2) return '🥈'
  if (pos === 3) return '🥉'
  return ''
}

const fetchAtletas = async () => {
  loading.value = true
  try {
    const response = await api.get('/atleta')
    atletas.value = response.data
  } catch (err) {
    error.value = 'Error al cargar atletas'
  } finally {
    loading.value = false
  }
}

const fetchCiudades = async () => {
  try {
    const response = await api.get('/ciudad')
    ciudades.value = response.data
  } catch (err) {
    console.error(err)
  }
}

const editAtleta = (id: number) => router.push(`/atletas/editar/${id}`)

const deleteAtleta = async (id: number) => {
  if (!confirm('¿Eliminar atleta?')) return
  try {
    await api.delete(`/atleta/${id}`)
    await fetchAtletas()
  } catch (err) {
    alert('Error al eliminar')
  }
}

onMounted(() => {
  fetchAtletas()
  fetchCiudades()
})
</script>