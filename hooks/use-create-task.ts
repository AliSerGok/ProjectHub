import { CreateTask } from "@/types/types"
import { useMutation } from "@tanstack/react-query"

export async function createTask(slug: string, params: CreateTask) {
    const res = await fetch(`/api/projects/${slug}/task`, {
        method: "POST",
        headers: {"content-type": "application/json"},
        body: JSON.stringify(params)})
    if (!res.ok) throw new Error("Failed to create task")
    return res.json()
}

export const useCreateTask = (slug: string) => {
    return useMutation({
        mutationFn: async (data: CreateTask) => createTask(slug, data)
    })
}