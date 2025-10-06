<template>
  <div class="container mx-auto px-4 py-8 max-w-2xl">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">{{ isEdit ? 'Editar' : 'Nueva' }} Ciudad</h1>
      <button @click="$router.push('/ciudades')" class="text-gray-600 hover:text-gray-800 font-medium">← Volver</button>
    </div>

    <div class="bg-white rounded-lg shadow-md p-8">
      <form @submit.prevent="handleSubmit">
        <div class="mb-6">
          <label for="nombre" class="block text-sm font-medium text-gray-700 mb-2">
            Nombre de la Ciudad <span class="text-red-500">*</span>
          </label>
          <input
            id="nombre"
            v-model="form.nombre"
            type="text"
            placeholder="Ej: Córdoba"
            required
            maxlength="100"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            :class="{ 'border-red-500': errors.nombre }"
          />
          <p v-if="errors.nombre" class="mt-1 text-sm text-red-600">{{ errors.nombre }}</p>
        </div>

        <div v-if="error" class="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{{ error }}</div>

        <div class="flex gap-4">
          <button type="submit" :disabled="loading" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 disabled:bg-gray-400">
            {{ loading ? 'Guardando...' : 'Guardar' }}
          </button>
          <button type="button" @click="$router.push('/ciudades')" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-6 rounded-lg transition duration-200">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '../services/api'

const router = useRouter()
const route = useRoute()

const form = ref({ nombre: '' })
const errors = ref({ nombre: '' })
const loading = ref(false)
const error = ref('')
const isEdit = ref(false)
const ciudadId = ref<number | null>(null)

const validateForm = (): boolean => {
  errors.value = { nombre: '' }
  if (!form.value.nombre.trim()) {
    errors.value.nombre = 'El nombre es requerido'
    return false
  }
  if (form.value.nombre.length < 2) {
    errors.value.nombre = 'Mínimo 2 caracteres'
    return false
  }
  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return
  loading.value = true
  error.value = ''
  try {
    if (isEdit.value && ciudadId.value) {
      await api.patch(`/ciudad/${ciudadId.value}`, form.value)
    } else {
      await api.post('/ciudad', form.value)
    }
    router.push('/ciudades')
  } catch (err: any) {
    error.value = 'Error al guardar'
  } finally {
    loading.value = false
  }
}

const loadCiudad = async (id: number) => {
  try {
    const response = await api.get(`/ciudad/${id}`)
    form.value.nombre = response.data.nombre
  } catch (err) {
    error.value = 'Error al cargar'
    setTimeout(() => router.push('/ciudades'), 2000)
  }
}

onMounted(() => {
  const id = route.params.id
  if (id) {
    isEdit.value = true
    ciudadId.value = Number(id)
    loadCiudad(ciudadId.value)
  }
})
</script>