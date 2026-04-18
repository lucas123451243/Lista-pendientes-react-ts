import { useState } from "react"
import { ListaTareas } from "./ListaTareas" // ✅ IMPORT FALTABA

export const TodoApp = () => {

    const [nuevaTarea, setNuevaTarea] = useState<string>('')
    const [listaTareas, setListaTareas] = useState<string[]>([])

    const handleAddTask = () => {
        if (nuevaTarea.trim() === '') return
        setListaTareas(tareasAnteriores => [...tareasAnteriores, nuevaTarea])
        setNuevaTarea('')
    }
    
    // ❌ ERROR ANTERIOR:
    // Había una llave "}" acá que cerraba el componente antes del return
    // 👉 YA LA ELIMINAMOS

    const handleBorrarTarea = (index: number) => {
        setListaTareas(tareas => tareas.filter((_, i) => i !== index))
    }

    return (
        <div>
            <h1>Lista de Tareas</h1>

            <div>
                <input 
                    type="text"
                    value={nuevaTarea}
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    placeholder="Nueva Tarea"
                />

                <button onClick={handleAddTask}>
                    Agregar Tarea
                </button>
            </div>

            {/* ❌ ERROR:
                estabas pasando mal la prop → ListaTareas={listaTareas}
                eso no existe

               ✅ CORRECTO:
                listaTareas={listaTareas}
            */}
            <ListaTareas 
                listaTareas={listaTareas} 
                borrarTarea={handleBorrarTarea} 
            />

        </div>
    )
}