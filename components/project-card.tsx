import { Project } from "@/types/types";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
    const memberCount = project.members?.length ?? 0;
    const taskCount = project.tasks?.length ?? 0;

    return (
        <Link href={`/projects/${project.slug}`}>
            <Card className="py-0 border-2 hover:shadow-md transition-shadow cursor-pointer mb-5" style={{ borderColor: project?.color }}>
                <CardHeader className="flex items-center justify-between">
                    <span className="font-bold text-lg">{project.name}</span>
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: project?.color }} />
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {project.description ?? "No description"}
                    </p>
                </CardContent>
                <CardFooter className="flex items-center justify-between text-xs text-muted-foreground pb-4">
                    <div className="flex gap-3">
                        <span>{memberCount} members</span>
                        <span>{taskCount} tasks</span>
                    </div>
                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </CardFooter>
            </Card>
        </Link>
    );
}
