
"use client"
import React, { useEffect, useState } from "react";
import TodoList from "./TodoList";
import { addTodo, getAllTodo } from "../utils/supabaseFunctions";

const TodoApp = () => {
    const [todos, setTodos] = useState<any>([])
    const [title, setTitle] = useState<string>("")

    useEffect(() => {
        const getTodos = async () => {
            const todos = await getAllTodo()
            setTodos(todos)
            console.log(todos)
        }
        getTodos()


        
    }, [])

    const handleSubmit =async (e: any) => {
        e.preventDefault()

        if (title === "") return

        await addTodo(title)

        const newTodos = await getAllTodo()
    setTodos(newTodos)

        setTitle("")
    }  


    return (
        <section className="mr-2 text-center mb-2 text-2x1 font-medium">
            <h3>Supabase Todo App</h3>
            <form onSubmit={(e) => handleSubmit(e)}>
                <input type="text" value={title} className="shadow-lg p-1 outline-none" onChange={(e) => setTitle(e.target.value)} />
                <button className="shadow-md border px-1 py-1 rounded-lg bg-green-200">
                    Add
                </button>
            </form>
            <TodoList todos={todos} setTodos={setTodos} />
        </section>
    )
}

export default TodoApp