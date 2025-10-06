<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
    <div class="max-w-4xl w-full">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold text-gray-800 mb-4">Sistema de Gestión de Maratón</h1>
        <p class="text-xl text-gray-600">Administrá ciudades y atletas participantes</p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        
        <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 cursor-pointer" @click="$router.push('/ciudades')">
          <div class="text-center">
            <div class="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-3">Ciudades</h2>
            <p class="text-gray-600 mb-6">Administrá las ciudades participantes del maratón</p>
            <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200">
              Ver Ciudades
            </button>
          </div>
        </div>

       
        <div class="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 cursor-pointer" @click="$router.push('/atletas')">
          <div class="text-center">
            <div class="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-800 mb-3">Atletas</h2>
            <p class="text-gray-600 mb-6">Gestioná los atletas y sus resultados en el maratón</p>
            <button class="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200">
              Ver Atletas
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>