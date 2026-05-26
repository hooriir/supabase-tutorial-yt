import { supabase } from "../utils/supabase"

export const getAllTodo = async () => {
    const { data, error } = await supabase
    .from("Todo")
    .select("*")

    if (error) {
        console.log(error)
        return []
    }


    return data ?? []
}

export const addTodo = async (title: string) => {
    await supabase.from("Todo").insert({title: title})
 }

 export const deleteTodo =async (id: number) => {
    await supabase.from("Todo").delete().eq("id", id)
 }