# Cómo Agregar los 15 Pilotos

## Estado Actual
- ✅ Sistema de rotación funcionando correctamente
- ✅ Duración configurada: 30 segundos por piloto
- ✅ Pilotos actuales: 2 (Broxa24, DARKOUS666)
- ⏳ Pilotos faltantes: 13

## Pasos para Agregar Nuevos Pilotos

### 1. Crear la Carpeta del Piloto
Para cada nuevo piloto, crea una carpeta con su nombre, por ejemplo:
```
Tabla de lideres cards/
├── Piloto1/
├── Piloto2/
├── Piloto3/
... etc
```

### 2. Copiar la Estructura Base
Copia todo el contenido de una carpeta existente (como `Broxa24/` o `DARKOUS666/`) a la nueva carpeta:

```
NuevoPiloto/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
        ├── driver.png
        └── ferrari.png (u otra imagen de equipo)
```

### 3. Personalizar el Piloto

#### En `index.html`:
1. **Cambiar el nombre del piloto** (líneas 31-32):
   ```html
   <div class="driver-name">
       <span class="first-name">NOMBRE_PILOTO</span>
       <span class="last-name">VIP</span>
   </div>
   ```

2. **Cambiar la posición** (línea 22):
   ```html
   <div class="driver-number-bg">Xº</div>
   ```
   Donde X es la posición del piloto (1º, 2º, 3º... 15º)

3. **Cambiar los puntos/experiencia** (línea 38):
   ```html
   <div class="points-value" data-points="98">XXX</div>
   ```
   Cambia XXX por los puntos del piloto

4. **Cambiar las imágenes**:
   - Reemplaza `assets/images/driver.png` con la imagen del piloto
   - Reemplaza `assets/images/ferrari.png` con el logo del equipo si es diferente

### 4. Generar la Configuración Automáticamente

Una vez que hayas creado TODAS las carpetas de pilotos y editado sus `index.html`:

```bash
node generate-config.js
```

Este comando:
- 📁 Escanea todas las carpetas
- 📊 Lee la posición de cada piloto desde su `driver-number-bg`
- 🔄 Ordena automáticamente por posición (1º, 2º, 3º... 15º)
- 💾 Genera el archivo `config.js` correcto

### 5. Probar el Sistema

1. Abre `index.html` en el navegador
2. Verifica que los 15 pilotos aparezcan en orden correcto
3. Cada uno debe mostrarse durante 30 segundos

## Checklist para Cada Piloto

Por cada piloto nuevo:
- [ ] Crear carpeta con nombre del piloto
- [ ] Copiar estructura base (index.html, css, js, assets)
- [ ] Editar nombre del piloto en `index.html`
- [ ] Editar posición (driver-number-bg) en `index.html`
- [ ] Editar puntos/experiencia en `index.html`
- [ ] Reemplazar imagen del piloto (`assets/images/driver.png`)
- [ ] Reemplazar logo del equipo si es necesario (`assets/images/ferrari.png`)

## Después de Agregar TODOS los Pilotos

```bash
# Ejecutar el generador de configuración
node generate-config.js

# Verificar que config.js tenga los 15 pilotos
# Abrir index.html en el navegador
# Verificar la rotación completa (15 pilotos × 30 segundos = 7.5 minutos por ciclo)
```

## Ejemplo de Orden de Posiciones
Si tienes estos pilotos con estas posiciones:

```
Piloto A - 1º  (primero)
Piloto B - 2º  (segundo)
Piloto C - 3º  (tercero)
...
Piloto O - 15º (último)
```

El sistema los mostrará en ese orden: A → B → C → ... → O → A → ...

## Tiempos del Sistema
- **Duración por piloto**: 30 segundos
- **Animación de transición**: 0.8 segundos
- **Ciclo completo (15 pilotos)**: 7.5 minutos
- **Delay inicial**: 0.5 segundos

## Modificar Tiempos (Opcional)

Si quieres cambiar la duración de visualización, edita `config.js`:

```javascript
const CONFIG = {
    displayDuration: 30000,    // Cambiar este valor (en milisegundos)
    animationDuration: 800,    // Duración de animación
    initialDelay: 500          // Delay inicial
};
```

Después ejecuta de nuevo `node generate-config.js` para actualizar.

---

## Resultado Final

Cuando termines, tendrás:
- 15 carpetas de pilotos
- Rotación automática cada 30 segundos
- Orden correcto según posición (1º a 15º)
- Ciclo infinito que vuelve al primero después del último
