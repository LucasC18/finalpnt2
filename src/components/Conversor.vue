<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center">Convertidor de Distancia</h2>

    <div class="mb-3">
      <label class="form-label">
        Kilómetros (km):
      </label>

      <input type="number" class="form-control" v-model="km" />
    </div>

    <p v-if="km !== null" :style="{ color: colorTexto }">
      Metros (m): {{ metros }}
    </p>

    <p v-if="km !== null" :style="{ color: colorTexto }">
      Millas (mi): {{ millas }}
    </p>
  </div>
</template>

<script>
import { distancia } from '../stores/distancia'

export default {
  name: 'Conversor',

  computed: {
    store() {
      return distancia()
    },

    km: {
      get() {
        return this.store.kilometros
      },
      set(valor) {
        this.store.setKilometros(valor)
      }
    },

    metros() {
      return this.store.metros
    },
    millas() {
      return this.store.millas
    },
    colorTexto() {
      return this.store.colorTexto
    }
  }
}
</script>
