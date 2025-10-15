//  Datos iniciales de estudiantes
export const estudiantes = [
    { 
        id: 1, 
        nombre: "Ana García", 
        curso: "JavaScript", 
        nota: 85, 
        activo: true 
    },
    { 
        id: 2, 
        nombre: "Carlos López", 
        curso: "React", 
        nota: 92, 
        activo: false 
    },
    { 
        id: 3, 
nombre: "María Rodríguez", 
        curso: "JavaScript", 
        nota: 78, 
        activo: true 
    },
    { 
        id: 4, 
        nombre: "Juan Martínez", 
        curso: "Node.js", 
        nota: 88, 
        activo: true 
    },
    { 
        id: 5, 
        nombre: "Laura Fernández", 
        curso: "React", 
        nota: 95, 
        activo: false 
    }
];

//  Plantilla base para nuevos estudiantes
export const estudianteBase = {
    id: null,
    nombre: "",
    curso: "JavaScript",
    nota: 0,
    activo: true
};