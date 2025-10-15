/**
 *  4. MÓDULOS ES6 (20 puntos)
 * Módulo de estadísticas y cálculos
 */

// a) Exportar funciones (10 pts)
export { 
    obtenerNombres, 
    estudiantesActivos, 
    promedioNotas 
} from './funciones.js';

// Funciones específicas de estadísticas
export const calcularEstadisticasCurso = (estudiantes, curso) => {
    const estudiantesCurso = estudiantes.filter(est => est.curso === curso);
    
    if (estudiantesCurso.length === 0) {
        return null;
    }
    
    const notas = estudiantesCurso.map(est => est.nota);
    const promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
    
    return {
        curso,
        cantidad: estudiantesCurso.length,
        promedio: Math.round(promedio * 100) / 100,
        maxNota: Math.max(...notas),
        minNota: Math.min(...notas),
        activos: estudiantesCurso.filter(est => est.activo).length
    };
};

export const obtenerResumenEstadisticas = (estudiantes) => {
    const cursos = [...new Set(estudiantes.map(est => est.curso))];
    
    const estadisticasPorCurso = cursos.map(curso => 
        calcularEstadisticasCurso(estudiantes, curso)
    ).filter(Boolean);
    
    const totalEstudiantes = estudiantes.length;
    const promedioGeneral = estudiantes.reduce((acc, est) => acc + est.nota, 0) / totalEstudiantes;
    const estudiantesActivosCount = estudiantes.filter(est => est.activo).length;
    
    return {
        totalEstudiantes,
        promedioGeneral: Math.round(promedioGeneral * 100) / 100,
        estudiantesActivos: estudiantesActivosCount,
        estudiantesInactivos: totalEstudiantes - estudiantesActivosCount,
        porCurso: estadisticasPorCurso
    };
};