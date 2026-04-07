"use client";
import ProjectCard from "@/components/project-card";
import { Card } from "@/components/ui/card";
import { useGetProjects } from "@/hooks/use-get-projects";

export default function ProjectsPage() {
    const { data: projects, error, isLoading } = useGetProjects();
    console.log({ projects})
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Projects</h1>
            {isLoading && <p>Loading...</p>}
            {error && <p>Error loading projects: {error.message}</p>}
            <div className="max-w-xl mx-auto">
                {projects && projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    )   
}