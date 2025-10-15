import { estudiantes } from './datos.js';

/**
 *  3. PROMESAS Y ASYNC/AWAIT (30 puntos)
 */

// a) Simular carga de datos con promesas (15 pts)
export function cargarEstudiantes() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                // Simulamos un 10% de probabilidad de error
                if (Math.random() < 0.1) {
                    throw new Error(' Error simulado en la carga de datos');
                }
                
                // Devolvemos una copia para no modificar el original
                const estudiantesCopia = JSON.parse(JSON.stringify(estudiantes));
                resolve(estudiantesCopia);
            } catch (error) {
                reject(error);
            }
        }, 1500);
    });
}

// b) Usar async/await para procesar datos (15 pts)
export async function procesarEstudiantes() {
    try {
        console.log(' Cargando datos de estudiantes...');
        const datos = await cargarEstudiantes();
        
        console.log(' Datos cargados correctamente');
        console.log(' Procesando estudiantes con nota >= 80...');
        
        const estudiantesFiltrados = datos.filter(est => est.nota >= 80);
        
        console.log(` Encontrados ${estudiantesFiltrados.length} estudiantes excelentes`);
        return estudiantesFiltrados;
        
    } catch (error) {
        console.error(' Error en procesarEstudiantes:', error.message);
        throw new Error(`No se pudieron procesar los estudiantes: ${error.message}`);
    }
}

// c) Función adicional con async/await para estadísticas
export async function obtenerEstadisticasCompletas() {
    try {
        const datos = await cargarEstudiantes();
        
        const estadisticas = {
            total: datos.length,
            activos: datos.filter(est => est.activo).length,
            inactivos: datos.filter(est => !est.activo).length,
            promedio: datos.reduce((acc, est) => acc + est.nota, 0) / datos.length,
            maxNota: Math.max(...datos.map(est => est.nota)),
            minNota: Math.min(...datos.map(est => est.nota)),
            porCurso: datos.reduce((acc, est) => {
                acc[est.curso] = (acc[est.curso] || 0) + 1;
                return acc;
            }, {})
        };
        
        return estadisticas;
        
    } catch (error) {
        console.error(' Error al obtener estadísticas:', error);
        throw error;
    }
}

// d) Función para simular guardado de datos
export function guardarEstudiante(estudiante) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                // Validaciones
                if (!estudiante.nombre || estudiante.nombre.trim() === '') {
                    throw new Error('El nombre del estudiante es requerido');
                }
                
                if (estudiante.nota < 0 || estudiante.nota > 100) {
                    throw new Error('La nota debe estar entre 0 y 100');
                }
                
                // Simulamos guardado exitoso
                const estudianteGuardado = {
                    ...estudiante,
                    id: Date.now(),
                    fechaCreacion: new Date().toISOString()
                };
                
                resolve(estudianteGuardado);
                
            } catch (error) {
                reject(error);
            }
        }, 1000);
    });
}