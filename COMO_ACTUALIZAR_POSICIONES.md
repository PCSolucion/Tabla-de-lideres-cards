# Cómo Actualizar las Posiciones de los Pilotos

## Proceso Automático vs Manual

### IMPORTANTE
Actualmente, las posiciones se configuran **manualmente** en dos lugares:

1. En el archivo `config.js` (determina el ORDEN de rotación)
2. En cada archivo `index.html` del piloto (el número visual que se muestra en la card)

**Estos dos valores DEBEN coincidir para que sea coherente.**

---

## Pasos para Actualizar Posiciones

### 1. Encuentra el valor en la card del piloto

Abre el archivo `index.html` de cada piloto y busca esta línea:

```html
<div class="driver-number-bg">5º</div>
```

Este es el **número de posición visual** que aparece en la card.

### 2. Actualiza el config.js

Edita `config.js` y asigna la misma posición:

```javascript
const DRIVERS_CONFIG = [
    {
        folder: 'Broxa24',
        position: 1  // Si su driver-number-bg dice "1º"
    },
    {
        folder: 'DARKOUS666',
        position: 5  // Si su driver-number-bg dice "5º"
    }
];
```

**NOTA**: El número en `position` debe ser el mismo que aparece en `driver-number-bg` (sin el símbolo º).

---

## Ejemplo Completo

Supongamos que tienes 3 pilotos:

### Piloto 1: Broxa24
- **Archivo**: `Broxa24/index.html`
- **driver-number-bg**: `<div class="driver-number-bg">1º</div>`
- **En config.js**: `position: 1`

### Piloto 2: DARKOUS666
- **Archivo**: `DARKOUS666/index.html`
- **driver-number-bg**: `<div class="driver-number-bg">5º</div>`
- **En config.js**: `position: 5`

### Piloto 3: NuevoPiloto
- **Archivo**: `NuevoPiloto/index.html`
- **driver-number-bg**: `<div class="driver-number-bg">3º</div>`
- **En config.js**: `position: 3`

### Resultado en config.js:

```javascript
const DRIVERS_CONFIG = [
    {
        folder: 'Broxa24',
        position: 1
    },
    {
        folder: 'NuevoPiloto',
        position: 3
    },
    {
        folder: 'DARKOUS666',
        position: 5
    }
];
```

**Orden de rotación**: Broxa24 → NuevoPiloto → DARKOUS666 (de mejor a peor posición)

---

## Script Automático (Futuro)

Para automatizar este proceso, se podría crear un script que:

1. Lea cada carpeta de piloto
2. Extraiga el valor de `driver-number-bg` de su `index.html`
3. Genere automáticamente el `config.js`

¿Te gustaría que cree este script automatizado?

---

## Checklist Rápido

Cuando agregues un nuevo piloto:

- [ ] Crear carpeta del piloto con su `index.html`
- [ ] Verificar el valor de `driver-number-bg` en su HTML
- [ ] Añadir el piloto a `config.js` con la posición correcta
- [ ] Recargar `index.html` principal en el navegador
- [ ] Verificar que aparece en el orden correcto
