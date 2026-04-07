import { useQuery } from "@tanstack/react-query";
import { Project } from "@/types/types";

async function fetchProjects(): Promise<Project[]> {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("Failed to fetch projects");
    return res.json();
}

export function useGetProjects() {
    return useQuery<Project[]>({
        queryKey: ["projects"],
        queryFn: fetchProjects,
    });
}
