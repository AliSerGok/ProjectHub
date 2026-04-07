import { useMutation } from "@tanstack/react-query";

export type CreateProjectData = {
    name: string;
    description?: string;
    color?: string;
}

async function createProject(data: CreateProjectData) {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!res.ok) throw new Error("Failed to create project");
            return res.json();
        }

export function useCreateProject() {
    return useMutation({
        mutationFn: (data: CreateProjectData) => createProject(data),

    })
}