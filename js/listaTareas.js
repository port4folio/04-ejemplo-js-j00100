let tareas = [];

function crearTarea(nombre, descripcion){

    let n_tarea = {id: Date.now(), nombre: nombre, descripcion: descripcion, completada: false};

    tareas.push(n_tarea);

}

function leerTareas(){

    return tareas;

}

function actualizarTarea(id, n_datos){

    let tarea = tareas.find(t => t.id = id);

    if(tarea){

        Object.assign(tarea, n_datos);

    }

}

function actualizarListaTareas(){

    let lista_tareas = document.getElementById('listaTareas');

    let l_tareas = leerTareas();

    l_tareas.forEach(e => {
        
        lista_tareas.innerHTML  += `<li>${e.id} - ${e.nombre}: ${e.descripcion}</li>`;
    
    });

}

function eliminarTarea(id){

    tareas = tareas.filter(t => t.id !== id);

}

let b_guardar = document.getElementById('btnAgregar');
let b_buscar = document.getElementById('btnBuscar');
let b_editar = document.getElementById('btnEditar');
let b_eliminar = document.getElementById('btnEliminar');
let cont_tarea = 0

actualizarListaTareas();

b_guardar.addEventListener('click', function () {

    let c_tarea = document.getElementById('tarea').value.trim();
    
    if(!c_tarea){

        alert("La tarea no puede ser vacia")

    }else{

        const cont_t = cont_tarea.toString();

        t_nombre = "Tarea" + " " + cont_t;

        crearTarea(t_nombre, c_tarea)

        alert("Tarea agregada")

        actualizarListaTareas();

    }

})

b_buscar.addEventListener('click', function(){


})

b_editar.addEventListener('click', function(){


})

b_eliminar.addEventListener('click', function(){


})