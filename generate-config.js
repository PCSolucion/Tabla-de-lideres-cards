/**
 * Script automático para generar configuración de pilotos
 * Este script lee todas las carpetas de pilotos y extrae sus posiciones
 * del elemento driver-number-bg en sus archivos index.html
 * 
 * USO:
 * 1. Coloca este archivo en la raíz del proyecto
 * 2. Ejecuta: node generate-config.js
 * 3. Se generará automáticamente config.js con las posiciones correctas
 */

const fs = require('fs');
const path = require('path');

const EXCLUDED_ITEMS = ['index.html', 'config.js', 'generate-config.js', 'README.md', 'COMO_ACTUALIZAR_POSICIONES.md', '.git', 'node_modules'];

/**
 * Extrae el número de posición del HTML de un piloto
 */
function extractPosition(htmlContent) {
    const match = htmlContent.match(/<div class="driver-number-bg">(\d+)º?<\/div>/);
    if (match && match[1]) {
        return parseInt(match[1], 10);
    }
    return null;
}

/**
 * Lee todas las carpetas de pilotos y genera la configuración
 */
function generateDriversConfig() {
    const currentDir = __dirname;
    const items = fs.readdirSync(currentDir);

    const drivers = [];

    items.forEach(item => {
        // Saltar archivos y carpetas excluidas
        if (EXCLUDED_ITEMS.includes(item)) {
            return;
        }

        const itemPath = path.join(currentDir, item);
        const stats = fs.statSync(itemPath);

        // Solo procesar directorios
        if (!stats.isDirectory()) {
            return;
        }

        // Buscar index.html en la carpeta del piloto
        const indexPath = path.join(itemPath, 'index.html');

        if (fs.existsSync(indexPath)) {
            try {
                const htmlContent = fs.readFileSync(indexPath, 'utf-8');
                const position = extractPosition(htmlContent);

                if (position !== null) {
                    drivers.push({
                        folder: item,
                        position: position
                    });
                    console.log(`✓ ${item}: Posición ${position}`);
                } else {
                    console.warn(`⚠ ${item}: No se encontró driver-number-bg`);
                }
            } catch (err) {
                console.error(`✗ Error leyendo ${item}/index.html:`, err.message);
            }
        } else {
            console.warn(`⚠ ${item}: No tiene index.html`);
        }
    });

    // Ordenar por posición
    drivers.sort((a, b) => a.position - b.position);

    return drivers;
}

/**
 * Genera el contenido del archivo config.js
 */
function generateConfigContent(drivers) {
    let content = `// Configuración de pilotos para la tabla de líderes
// Este archivo fue generado automáticamente el ${new Date().toISOString()}
// Para regenerarlo, ejecuta: node generate-config.js
//
// Cada piloto tiene:
// - folder: nombre de la carpeta del piloto
// - position: posición extraída del driver-number-bg en su index.html

const DRIVERS_CONFIG = [\n`;

    drivers.forEach((driver, index) => {
        content += `    {\n`;
        content += `        folder: '${driver.folder}',\n`;
        content += `        position: ${driver.position}`;
        if (index === drivers.length - 1) {
            content += `\n    }\n`;
        } else {
            content += `\n    },\n`;
        }
    });

    content += `];

// Configuración de tiempos
const CONFIG = {
    displayDuration: 30000,    // Tiempo que se muestra cada card (ms) - 30 segundos
    animationDuration: 800,    // Duración de la animación de entrada/salida (ms)
    initialDelay: 500          // Delay antes de mostrar la primera card (ms)
};
`;

    return content;
}

/**
 * Función principal
 */
function main() {
    console.log('🔍 Escaneando carpetas de pilotos...\n');

    const drivers = generateDriversConfig();

    if (drivers.length === 0) {
        console.error('\n❌ No se encontraron pilotos válidos');
        process.exit(1);
    }

    console.log(`\n✓ Se encontraron ${drivers.length} pilotos\n`);
    console.log('📋 Orden de rotación:');
    drivers.forEach((driver, index) => {
        console.log(`   ${index + 1}. ${driver.folder} (Posición ${driver.position}º)`);
    });

    const configContent = generateConfigContent(drivers);
    const configPath = path.join(__dirname, 'config.js');

    fs.writeFileSync(configPath, configContent, 'utf-8');

    console.log(`\n✓ Archivo config.js generado exitosamente!`);
    console.log(`📁 Ubicación: ${configPath}`);
}

// Ejecutar
main();
