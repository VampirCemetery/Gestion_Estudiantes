/**
 *  MÓDULO PRINCIPAL - Gestor de Estudiantes ES6+
 * Este módulo coordina toda la funcionalidad de la aplicación
 */

// Importar módulos
import { estudiantes, estudianteBase } from './datos.js';
import { 
    obtenerNombres, 
    estudiantesActivos, 
    promedioNotas, 
    mostrarInfoEstudiante, 
    crearNuevoEstudiante,
    clasificarEstudiante 
} from './funciones.js';

import { 
    cargarEstudiantes, 
    procesarEstudiantes, 
    obtenerEstadisticasCompletas,
    guardarEstudiante 
} from './promesas.js';

import { 
    calcularEstadisticasCurso, 
    obtenerResumenEstadisticas 
} from './estadisticas.js';

//  Variables globales
let estudiantesGlobal = [...estudiantes];

//  Elementos del DOM
const estudiantesList = document.getElementById('estudiantes-list');
const estadisticasDiv = document.getElementById('estadisticas');
const formEstudiante = document.getElementById('form-estudiante');

//  INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
    console.log(' Gestor de Estudiantes ES6+ Iniciado');
    inicializarAplicacion();
});

/**
 *  Función de inicialización
 */
async function inicializarAplicacion() {
    try {
        // Cargar datos iniciales
        await cargarDatosIniciales();
        
        // Configurar event listeners
        configurarEventListeners();
        
        // Mostrar datos iniciales
        mostrarEstudiantes(estudiantesGlobal);
        actualizarEstadisticas();
        
    } catch (error) {
        console.error(' Error en inicialización:', error);
        mostrarError('Error al inicializar la aplicación');
    }
}

/**
 *  Cargar datos iniciales
 */
async function cargarDatosIniciales() {
    try {
        mostrarLoading(estudiantesList, 'Cargando estudiantes...');
        estudiantesGlobal = await cargarEstudiantes();
        console.log(' Datos cargados:', estudiantesGlobal);
    } catch (error) {
        console.error(' Error cargando datos:', error);
        mostrarError('Error al cargar los datos de estudiantes');
        // Usar datos locales como fallback
        estudiantesGlobal = [...estudiantes];
    }
}

/**
 *  Configurar event listeners
 */
function configurarEventListeners() {
    // Botones de funcionalidades
    document.getElementById('btn-cargar').addEventListener('click', manejarCargarEstudiantes);
    document.getElementById('btn-activos').addEventListener('click', manejarEstudiantesActivos);
    document.getElementById('btn-excelentes').addEventListener('click', manejarEstudiantesExcelentes);
    document.getElementById('btn-promedio').addEventListener('click', manejarCalcularPromedio);
    
    // Formulario de nuevo estudiante
    formEstudiante.addEventListener('submit', manejarNuevoEstudiante);
}

/**
 *  Manejadores de eventos
 */
async function manejarCargarEstudiantes() {
    try {
        mostrarLoading(estudiantesList, 'Recargando estudiantes...');
        estudiantesGlobal = await cargarEstudiantes();
        mostrarEstudiantes(estudiantesGlobal);
        actualizarEstadisticas();
        mostrarMensaje(' Estudiantes cargados correctamente');
    } catch (error) {
        mostrarError('Error al cargar estudiantes: ' + error.message);
    }
}

function manejarEstudiantesActivos() {
    const activos = estudiantesActivos(estudiantesGlobal);
    mostrarEstudiantes(activos, 'Estudiantes Activos');
}

async function manejarEstudiantesExcelentes() {
    try {
        mostrarLoading(estudiantesList, 'Buscando estudiantes excelentes...');
        const excelentes = await procesarEstudiantes();
        mostrarEstudiantes(excelentes, 'Estudiantes Excelentes (Nota ≥ 80)');
    } catch (error) {
        mostrarError('Error al procesar estudiantes: ' + error.message);
    }
}

function manejarCalcularPromedio() {
    const promedio = promedioNotas(estudiantesGlobal);
    mostrarMensaje(` Promedio general: ${promedio.toFixed(2)}`);
    actualizarEstadisticas();
}

async function manejarNuevoEstudiante(event) {
    event.preventDefault();
    
    try {
        const formData = new FormData(formEstudiante);
        const datosEstudiante = {
            nombre: document.getElementById('nombre').value,
            curso: document.getElementById('curso').value,
            nota: parseInt(document.getElementById('nota').value),
            activo: document.getElementById('activo').checked
        };
        
        // Validar datos
        if (!datosEstudiante.nombre.trim()) {
            throw new Error('El nombre es requerido');
        }
        
        if (datosEstudiante.nota < 0 || datosEstudiante.nota > 100) {
            throw new Error('La nota debe estar entre 0 y 100');
        }
        
        // Crear y guardar estudiante
        const nuevoEstudiante = crearNuevoEstudiante(datosEstudiante);
        const estudianteGuardado = await guardarEstudiante(nuevoEstudiante);
        
        // Agregar a la lista global
        estudiantesGlobal.push(estudianteGuardado);
        
        // Actualizar interfaz
        mostrarEstudiantes(estudiantesGlobal);
        actualizarEstadisticas();
        formEstudiante.reset();
        
        mostrarMensaje(` Estudiante "${estudianteGuardado.nombre}" agregado correctamente`);
        
    } catch (error) {
        mostrarError('Error al agregar estudiante: ' + error.message);
    }
}

/**
 *  FUNCIONES DE INTERFAZ
 */

function mostrarEstudiantes(listaEstudiantes, titulo = 'Todos los Estudiantes') {
    if (!listaEstudiantes.length) {
        estudiantesList.innerHTML = `<div class="error">No hay estudiantes para mostrar</div>`;
        return;
    }
    
    const estudiantesHTML = listaEstudiantes.map(estudiante => {
        const { clasificacion, clase } = clasificarEstudiante(estudiante.nota);
        const estado = estudiante.activo ? 'activo' : 'inactivo';
        const icono = estudiante.activo ? '✅' : '⏸️';
        
        return `
            <div class="estudiante-card ${estado}">
                <div class="estudiante-nombre">${icono} ${estudiante.nombre}</div>
                <div class="estudiante-info"> Curso: ${estudiante.curso}</div>
                <div class="estudiante-info estudiante-nota ${clase}">
                     Nota: ${estudiante.nota} - ${clasificacion}
                </div>
                <div class="estudiante-info"> ID: ${estudiante.id}</div>
                <div class="estudiante-info">${mostrarInfoEstudiante(estudiante)}</div>
            </div>
        `;
    }).join('');
    
    estudiantesList.innerHTML = `
        <h3>${titulo} (${listaEstudiantes.length})</h3>
        ${estudiantesHTML}
    `;
}

async function actualizarEstadisticas() {
    try {
        const resumen = obtenerResumenEstadisticas(estudiantesGlobal);
        
        const statsHTML = `
            <div class="stat-card">
                <div>👥 Total Estudiantes</div>
                <div class="stat-value">${resumen.totalEstudiantes}</div>
            </div>
            <div class="stat-card">
                <div> Promedio General</div>
                <div class="stat-value">${resumen.promedioGeneral}</div>
            </div>
            <div class="stat-card">
                <div> Estudiantes Activos</div>
                <div class="stat-value">${resumen.estudiantesActivos}</div>
            </div>
            <div class="stat-card">
                <div>⏸ Estudiantes Inactivos</div>
                <div class="stat-value">${resumen.estudiantesInactivos}</div>
            </div>
        `;
        
        estadisticasDiv.innerHTML = statsHTML;
        
    } catch (error) {
        console.error('Error actualizando estadísticas:', error);
        estadisticasDiv.innerHTML = '<div class="error">Error al cargar estadísticas</div>';
    }
}

function mostrarLoading(elemento, mensaje = 'Cargando...') {
    elemento.innerHTML = `<div class="loading">⏳ ${mensaje}</div>`;
}

function mostrarMensaje(mensaje) {
    // Podrías implementar un sistema de notificaciones más elaborado
    console.log('💬 ' + mensaje);
    alert(mensaje); // Simple alert como ejemplo
}

function mostrarError(mensaje) {
    console.error(' ' + mensaje);
    alert(' ' + mensaje); // Simple alert como ejemplo
}

//  Exportar funciones principales para posible uso externo
export { 
    estudiantesGlobal as getEstudiantes,
    mostrarEstudiantes,
    actualizarEstadisticas
};