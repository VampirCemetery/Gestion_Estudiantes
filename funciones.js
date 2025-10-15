import { estudiantes } from './datos.js';

/**
 *  1. FUNCIONES FLECHA Y MÉTODOS DE ARRAY (25 puntos)
 */

// a) Convertir a funciones flecha (5 pts)
export const obtenerNombres = estudiantes => estudiantes.map(est => est.nombre);

// b) Filtrar estudiantes activos (10 pts)
export const estudiantesActivos = estudiantes => estudiantes.filter(est => est.activo);

// c) Calcular promedio de notas (10 pts)
export const promedioNotas = estudiantes => {
    if (!estudiantes.length) return 0;
    return estudiantes.reduce((acc, est) => acc + est.nota, 0) / estudiantes.length;
};

/**
 *  2. DESESTRUCTURACIÓN Y TEMPLATE LITERALS (25 puntos)
 */

// a) Función que use desestructuración (10 pts)
export function mostrarInfoEstudiante(estudiante) {
    try {
        const { nombre, curso, nota } = estudiante;
        return `🎓 ${nombre} cursa ${curso} con nota ${nota}`;
    } catch (error) {
        console.error(' Error al mostrar información del estudiante:', error);
        return 'Información no disponible';
    }
}

// b) Crear nuevos objetos con spread operator (15 pts)
export function crearNuevoEstudiante(datos) {
    try {
        const { nombre, curso, nota, activo = true } = datos;
        const estudianteBase = {
            id: Date.now(),
            nombre: "",
            curso: "JavaScript",
            nota: 0,
            activo: true
        };

        const nuevoEstudiante = {
            ...estudianteBase,
            nombre: nombre || "Estudiante Nuevo",
            curso,
            nota: Math.max(0, Math.min(100, nota)),
            activo
        };

        return nuevoEstudiante;
    } catch (error) {
        console.error(' Error al crear nuevo estudiante:', error);
        throw new Error('No se pudo crear el estudiante');
    }
}

/**
 *  FUNCIONES ADICIONALES UTILITARIAS
 */

// Filtrar estudiantes por curso
export const estudiantesPorCurso = (estudiantes, curso) => 
    estudiantes.filter(est => est.curso === curso);

// Obtener estudiantes con nota superior a un valor
export const estudiantesConNotaSuperior = (estudiantes, notaMinima) =>
    estudiantes.filter(est => est.nota >= notaMinima);

// Clasificar estudiantes por nota
export const clasificarEstudiante = (nota) => {
    if (nota >= 90) return { clasificacion: 'Excelente', clase: 'nota-alta' };
    if (nota >= 80) return { clasificacion: 'Bueno', clase: 'nota-media' };
    if (nota >= 70) return { clasificacion: 'Regular', clase: 'nota-media' };
    return { clasificacion: 'Necesita mejorar', clase: 'nota-baja' };
};

// Generar ID único
export const generarId = () => `est_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;