import { Project } from "@/types/types";
import { useQuery } from "@tanstack/react-query";

export async function fetchProject(slug: string){
    const res = await fetch(`/api/projects/${slug}`)
    if (!res.ok) throw new Error(`Failed to fetch project ${slug}`);

    return res.json()
}

export function useGetProject(slug: string) {
    return useQuery<Project>({
        queryKey: ["project", slug],
        queryFn: () => fetchProject(slug),
        enabled: !!slug
    })
}