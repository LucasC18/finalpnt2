# Conversor de Distancia - Vue 3 + Pinia

Aplicación frontend desarrollada con Vue 3 que permite convertir una distancia ingresada en kilómetros (km) a metros (m) y millas (mi).

## Funcionalidad
- Ingreso de una distancia en kilómetros.
- Conversión automática y reactiva a:
  - Metros (con dos decimales).
  - Millas (con cuatro decimales).
- Cambio dinámico de color según el valor ingresado.
- Permite valores negativos.
- Sin uso de botones para el cálculo.

## Tecnologías utilizadas
- Vue 3 (Vue CLI)
- Pinia (estado global)
- JavaScript
- HTML
- CSS
- Bootstrap

## Estado global
El estado global se maneja con Pinia:
- El valor de kilómetros se guarda en el state.
- Las conversiones se realizan mediante getters.
- La modificación del estado se realiza únicamente mediante actions.
- La vista solo consume la información del store.

## Ejecución del proyecto

Instalar dependencias:
```bash
npm install
