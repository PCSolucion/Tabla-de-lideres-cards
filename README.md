# Tabla de Líderes - Sistema de Rotación de Cards F1

## Descripción
Sistema de rotación automática de tarjetas de pilotos de F1, mostrando cada card durante 10 segundos con animaciones suaves de entrada y salida.

## Características
- ✨ **Animaciones fluidas**: Entrada desde arriba y salida hacia abajo
- 🔄 **Rotación automática**: Cada card se muestra durante 10 segundos
- 📊 **Orden por posición**: Las cards se muestran en orden de clasificación
- ⚡ **Fácil configuración**: Añade o modifica pilotos editando un solo archivo

## Estructura de Archivos

```
Tabla de lideres cards/
│
├── index.html          # Archivo principal (abre este para ver la rotación)
├── config.js           # Configuración de pilotos y tiempos
├── README.md          # Este archivo
│
├── Broxa24/           # Carpeta del piloto 1
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
│
└── DARKOUS666/        # Carpeta del piloto 2
    ├── index.html
    ├── css/
    ├── js/
    └── assets/
```

## Cómo Usar

### Ver la rotación
1. Abre `index.html` en tu navegador
2. Las cards se mostrarán automáticamente en orden de posición
3. Cada card permanece visible durante 10 segundos

### Agregar un nuevo piloto

1. **Crea una nueva carpeta** con el nombre del piloto (ej: `NuevoPiloto/`)

2. **Copia la estructura** de una carpeta existente (debe tener `index.html`, `css/`, `js/`, `assets/`)

3. **Edita el archivo `config.js`** y añade el nuevo piloto:

```javascript
const DRIVERS_CONFIG = [
    {
        folder: 'Broxa24',
        position: 1  // Primer lugar
    },
    {
        folder: 'DARKOUS666',
        position: 2  // Segundo lugar
    },
    {
        folder: 'NuevoPiloto',
        position: 3  // Tercer lugar
    }
];
```

4. **Ajusta la posición** en el archivo `index.html` del piloto:
   - Abre `NuevoPiloto/index.html`
   - Busca la línea: `<div class="driver-number-bg">X º</div>`
   - Cambia el número según corresponda

### Actualizar config.js automáticamente (RECOMENDADO)

En lugar de editar manualmente `config.js`, puedes usar el script automático:

1. **Ejecuta el script**:
   ```bash
   node generate-config.js
   ```

2. El script:
   - Busca todas las carpetas de pilotos
   - Lee el valor de `driver-number-bg` de cada `index.html`
   - Genera automáticamente `config.js` con las posiciones correctas
   - Ordena los pilotos por posición automáticamente

3. Recarga `index.html` en el navegador y listo!

**Ventajas**:
- ✅ No hay que editar manualmente
- ✅ Evita errores de sincronización
- ✅ Lee directamente desde las cards
- ✅ Ordena automáticamente

### Modificar tiempos

Edita el archivo `config.js`:

```javascript
const CONFIG = {
    displayDuration: 10000,    // Tiempo en milisegundos (10000 = 10 segundos)
    animationDuration: 800,    // Duración de la animación (800 = 0.8 segundos)
    initialDelay: 500          // Delay inicial antes de mostrar la primera card
};
```

## Animaciones

- **Entrada**: La card aparece desde arriba hacia abajo con efecto "bounce"
- **Salida**: La card desaparece hacia abajo con efecto suave
- **Duración**: 0.8 segundos por transición

## Notas Técnicas

- El sistema ordena automáticamente los pilotos por el campo `position` (menor = mejor)
- Se utiliza `iframe` para cargar cada card de forma independiente
- Las animaciones usan `cubic-bezier` para un efecto más natural
- El sistema es cíclico: después de mostrar todos los pilotos, vuelve al primero

## Solución de Problemas

### Las cards no se muestran
- Verifica que cada carpeta de piloto tenga un archivo `index.html`
- Comprueba la consola del navegador (F12) para ver errores
- Asegúrate de que los nombres de carpeta en `config.js` coincidan exactamente

### Las animaciones no funcionan correctamente
- Intenta aumentar `animationDuration` en `config.js`
- Verifica que no haya CSS conflictivo en las cards individuales

### El orden no es correcto
- Revisa los valores de `position` en `config.js`
- Recuerda: position 1 = primero, position 2 = segundo, etc.
