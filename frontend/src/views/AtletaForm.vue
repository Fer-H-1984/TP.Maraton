<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">{{ isEdit ? 'Editar' : 'Nuevo' }} Atleta</h1>
      <button @click="$router.push('/atletas')" class="text-gray-600 hover:text-gray-800 font-medium">← Volver</button>
    </div>

    <div class="bg-white rounded-lg shadow-md p-8">
      <form @submit.prevent="handleSubmit">
        <div class="mb-6">
          <label for="nombre" class="block text-sm font-medium text-gray-700 mb-2">Nombre completo <span class="text-red-500">*</span></label>
          <input id="nombre" v-model="form.nombre" type="text" placeholder="Ej: Juan Pérez" required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" :class="{ 'border-red-500': errors.nombre }" />
          <p v-if="errors.nombre" class="mt-1 text-sm text-red-600">{{ errors.nombre }}</p>
        </div>

        <div class="mb-6">
          <label for="dni" class="block text-sm font-medium text-gray-700 mb-2">DNI <span class="text-red-500">*</span></label>
          <input id="dni" v-model.number="form.dni" type="number" placeholder="12345678" required min="1000000" max="99999999"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" :class="{ 'border-red-500': errors.dni }" />
          <p v-if="errors.dni" class="mt-1 text-sm text-red-600">{{ errors.dni }}</p>
        </div>

        <div class="mb-6">
          <label for="tiempo" class="block text-sm font-medium text-gray-700 mb-2">Tiempo <span class="text-red-500">*</span></label>
          <input id="tiempo" v-model="form.tiempo" type="text" placeholder="2h 30m 15s" required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" :class="{ 'border-red-500': errors.tiempo }" />
          <p v-if="errors.tiempo" class="mt-1 text-sm text-red-600">{{ errors.tiempo }}</p>
        </div>

        <div class="mb-6">
          <label for="posicion" class="block text-sm font-medium text-gray-700 mb-2">Posición <span class="text-red-500">*</span></label>
          <input id="posicion" v-model.number="form.posicion" type="number" placeholder="1" required min="1"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" :class="{ 'border-red-500': errors.posicion }" />
          <p v-if="errors.posicion" class="mt-1 text-sm text-red-600">{{ errors.posicion }}</p>
        </div>

        <div class="mb-6">
          <label for="ciudadId" class="block text-sm font-medium text-gray-700 mb-2">Ciudad <span class="text-red-500">*</span></label>
          <select id="ciudadId" v-model.number="form.ciudadId" required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" :class="{ 'border-red-500': errors.ciudadId }">
            <option value="" disabled>Selecciona una ciudad</option>
            <option v-for="ciudad in ciudades" :key="ciudad.id" :value="ciudad.id">{{ ciudad.nombre }}</option>
          </select>
          <p v-if="errors.ciudadId" class="mt-1 text-sm text-red-600">{{ errors.ciudadId }}</p>
        </div>

        <div v-if="error" class="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{{ error }}</div>

        <div class="flex gap-4">
          <button type="submit" :disabled="loading" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg disabled:bg-gray-400">
            {{ loading ? 'Guardando...' : 'Guardar' }}
          </button>
          <button type="button" @click="$router.push('/atletas')" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-6 rounded-lg">Cancelar</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '../services/api'

interface Ciudad {
  id: number
  nombre: string
}

const router = useRouter()
const route = useRoute()

const form = ref({
  nombre: '',
  dni: null as number | null,
  tiempo: '',
  posicion: null as number | null,
  ciudadId: '' as number | string,
})

const errors = ref({
  nombre: '',
  dni: '',
  tiempo: '',
  posicion: '',
  ciudadId: '',
})

const ciudades = ref<Ciudad[]>([])
const loading = ref(false)
const error = ref('')
const isEdit = ref(false)
const atletaId = ref<number | null>(null)

const validateForm = (): boolean => {
  errors.value = { nombre: '', dni: '', tiempo: '', posicion: '', ciudadId: '' }
  let isValid = true

  if (!form.value.nombre.trim()) {
    errors.value.nombre = 'El nombre es requerido'
    isValid = false
  }
  if (!form.value.dni || form.value.dni < 1000000) {
    errors.value.dni = 'DNI inválido'
    isValid = false
  }
  if (!form.value.tiempo.trim()) {
    errors.value.tiempo = 'El tiempo es requerido'
    isValid = false
  }
  if (!form.value.posicion || form.value.posicion < 1) {
    errors.value.posicion = 'La posición debe ser mayor a 0'
    isValid = false
  }
  if (!form.value.ciudadId) {
    errors.value.ciudadId = 'Debes seleccionar una ciudad'
    isValid = false
  }
  return isValid
}

const handleSubmit = async () => {
  if (!validateForm()) return
  loading.value = true
  error.value = ''

  try {
    const data = {
      nombre: form.value.nombre,
      dni: form.value.dni,
      tiempo: form.value.tiempo,
      posicion: form.value.posicion,
      ciudadId: form.value.ciudadId,
    }

    if (isEdit.value && atletaId.value) {
      await api.patch(`/atleta/${atletaId.value}`, data)
    } else {
      await api.post('/atleta', data)
    }
    router.push('/atletas')
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Error al guardar'
  } finally {
    loading.value = false
  }
}

const loadAtleta = async (id: number) => {
  try {
    const response = await api.get(`/atleta/${id}`)
    const atleta = response.data
    form.value = {
      nombre: atleta.nombre,
      dni: atleta.dni,
      tiempo: atleta.tiempo,
      posicion: atleta.posicion,
      ciudadId: atleta.ciudad.id,
    }
  } catch (err) {
    error.value = 'Error al cargar atleta'
    setTimeout(() => router.push('/atletas'), 2000)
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

onMounted(() => {
  fetchCiudades()
  const id = route.params.id
  if (id) {
    isEdit.value = true
    atletaId.value = Number(id)
    loadAtleta(atletaId.value)
  }
})
</script>