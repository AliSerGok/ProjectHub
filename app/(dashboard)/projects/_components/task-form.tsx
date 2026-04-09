"use client"

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Project } from "@/types/types";
import { useCreateTask } from "@/hooks/use-create-task";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export default function TaskForm({project, onOpenForm} : {project: Project, onOpenForm: (open: boolean) => void}){
    const { slug } = useParams<{ slug: string }>()
    const [dueDate, setDueDate] = useState<Date>();
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [status, setStatus] = useState("")
    const [priority, setPriority] = useState("")
    const [assignee, setAssignee] = useState("")
    const createTask = useCreateTask(slug as string);
    const statusLabels: Record<string, string> = {
        BACKLOG: "Backlog",
        TODO: "To Do",
        IN_PROGRESS: "In Progress",
        IN_REVIEW: "In Review",
        DONE: "Done",
    };

    const handleCreateTask = () => {

        createTask.mutate({ 
            title,
            description,
            status: status as "BACKLOG" | "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE",
            priority: priority as "LOW" | "MEDIUM" | "HIGH" | "URGENT",
            dueDate: dueDate?.toISOString(),
            projectId: project.id,
            assigneeId: project.members?.find(m => m?.user?.name === assignee)?.userId,
        },{
            onSuccess: () => {
                setTitle("");
                setDescription("");
                setDueDate(undefined);
                setStatus("");
                setPriority("");
                setAssignee("");
                onOpenForm(false);
                toast.success("Task created successfully!");
            },
            onError: (error) => {
                    console.error("Error creating task:", error);
                    toast.error("Failed to create task.");
            }
        },
        )

    }

    return (
        <Card className="mx-0 rounded-sm">
            <CardContent className="space-y-6">
                <div>
                    <Label className="mb-2">Title</Label>
                    <Input className="" placeholder="Task Name" value={title} onChange={(e)=>setTitle(e.target.value)} />
                </div>
                <div>
                    <Label className="mb-2">Description</Label>
                    <Textarea  className="" placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
                </div>
                <div className="flex items-center gap-5 w-full justify-between mx-auto">
                    <div >
                        {/* <Label>Status:</Label> */}
                        <DropdownMenu>
                            <DropdownMenuTrigger className={cn("p-0.5 rounded-md border-1 border-gray-300 hover:ring-2 hover:ring-blue-500", status && "bg-blue-100 text-blue-800")} >
                                {statusLabels[status] || "Select Status"}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuItem onClick={() => setStatus("BACKLOG")}>Backlog</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setStatus("TODO")}>To Do</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setStatus("IN_PROGRESS")}>In Progress</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setStatus("IN_REVIEW")}>In Review</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setStatus("DONE")}>Done</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div >
                        {/* <Label>Priority</Label> */}
                        <DropdownMenu>
                            <DropdownMenuTrigger className={cn("border-1 p-0.5 rounded-md border-gray-300 hover:ring-2 hover:ring-blue-500", priority && "bg-blue-100 text-blue-800")} >
                                {priority || "Select Priority"}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent >
                                <DropdownMenuItem onClick={() => setPriority("LOW")}>LOW</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setPriority("MEDIUM")}>MEDIUM</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setPriority("HIGH")}>HIGH</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setPriority("URGENT")}>URGENT</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div>
                    {/* <Label>Assignee</Label> */}
                        <DropdownMenu>
                            <DropdownMenuTrigger  className={cn("border-1 p-0.5 rounded-md border-gray-300 hover:ring-2 hover:ring-blue-500", assignee && "bg-blue-100 text-blue-800")} >
                                {assignee || "Select Assignee"}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent >
                                {project?.members.map((member: { id: string; user: { name: string } }) => (
                                    <DropdownMenuItem key={member.id} onClick={() => setAssignee(member?.user?.name)}>
                                        {member?.user?.name}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div>
                    <Label>Due Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !dueDate && "text-muted-foreground")}>
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dueDate ? format(dueDate, "PPP") : "Select due date"}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={dueDate} onSelect={setDueDate} />
                        </PopoverContent>
                    </Popover>
                </div>
            </CardContent>
            <CardFooter>
                <Button className="ml-auto bg-blue-500 text-white hover:bg-blue-600" onClick={handleCreateTask}>
                    Create Task
                </Button>
            </CardFooter>
        </Card>
    )
}