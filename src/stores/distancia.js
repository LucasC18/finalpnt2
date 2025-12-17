import { defineStore } from 'pinia'

export const distancia = defineStore('distancia', {

  state: () => ({
    kilometros: null
  }),

  getters: {

    metros(state) {
      let resultado = null

      if (state.kilometros !== null) {
        resultado = (state.kilometros * 1000).toFixed(2)
      }

      return resultado
    },

    millas(state) {
      let resultado = null

      if (state.kilometros !== null) {
        resultado = (state.kilometros * 0.621371).toFixed(4)
      }

      return resultado
    },

    colorTexto(state) {
      let color = 'black'

      if (state.kilometros !== null) {
        if (state.kilometros <= 0) {
          color = 'blue'
        } else if (state.kilometros < 5) {
          color = 'magenta'
        } else {
          color = 'red'
        }
      }

      return color
    }
  },

  actions: {
    setKilometros(valor) {
      if (valor === '') {
        this.kilometros = null
      } else {
        this.kilometros = valor
      }
    }
  }
})
