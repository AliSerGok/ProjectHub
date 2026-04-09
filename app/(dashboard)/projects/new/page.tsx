"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateProject } from "@/hooks/use-create-project";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const colors = [
    { name: "Red", value: "#ef4444" },
    { name: "Blue", value: "#3b82f6" },
    { name: "Green", value: "#22c55e" },
    { name: "Purple", value: "#a855f7" },
    { name: "Orange", value: "#f97316" },
    { name: "Pink", value: "#ec4899" },
    { name: "Yellow", value: "#eab308" },
    { name: "Cyan", value: "#06b6d4" },
    { name: "Indigo", value: "#6366f1" },
    { name: "Gray", value: "#6b7280" },
];

export default function CreateProjectPage() {

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [color, setColor] = useState("#6b7280")
    const [error, setError] = useState<string | null>(null);
    const createProject = useCreateProject();
    const router = useRouter();

    function handleForm() {
        createProject.mutate({ name, description, color }, {
            onSuccess: () => {
                router.push("/projects");
                setName("");
                setDescription("");
                setColor("#6b7280");
                toast.success("Project created successfully!")

            },
            onError: (error) => {
                setError(error.message);
            },
        });}


    return (
        <Card className="max-w-md mx-auto flex flex-col gap-4 py-0">
            <CardHeader className="font-bold text-lg text-center text-blue-500 bg-yellow-50 border-b-2 border-yellow-200">New Project</CardHeader>
            <CardContent className="flex flex-col gap-3">
                {error && <div className="text-red-500">{error}</div>}
                <div className="flex flex-col gap-1">
                    <Label className="font-bold">Project Name</Label>
                    <Input value={name} onChange = {(e) => setName(e.target.value)} />
                </div>
                <div className="flex flex-col gap-1">
                    <Label className="font-bold">Project Description</Label>
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="flex flex-col gap-1">
                    <Label className="font-bold">Color</Label>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button style={{background: color}} size="sm">Select Color</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            {colors.map((c) => (
                                <DropdownMenuItem key={c.value} onClick={() => setColor(c.value)}>
                                    <div className="h-4 w-4 rounded-full mr-2" style={{ backgroundColor: c.value }} />
                                    {c.name}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardContent>
            <CardFooter className="justify-end">
                <Button onClick={handleForm} className="bg-blue-300 text-black font-bold">Create</Button>
            </CardFooter>
        </Card>
    )
}