"use client"
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useGetProject } from "@/hooks/use-get-project";
import { useParams } from "next/navigation";
import { useState } from "react";
import TaskForm from "../_components/task-form";
import { Project } from "@/types/types";

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = useParams<{ slug: string }>()
    const {data, isLoading} = useGetProject(slug)
    const [openForm, setOpenForm] = useState(false)
    console.log({ data });
    if (isLoading) return <div>Loading...</div>
    return (<>
        <Dialog open={openForm} onOpenChange={setOpenForm}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create Task</DialogTitle>
                </DialogHeader>
                <TaskForm onOpenForm={setOpenForm} project={data as Project}/>
            </DialogContent>
        </Dialog>
    <div 
  style={{ backgroundColor: data?.color + "60" }}
  className="max-w-3xl mx-auto h-9/10 rounded-md shadow-md flex flex-col">
    <div className="flex items-center">
    <h1 className="text-center mx-auto p-8 font-bold text-xl">{data?.name}</h1>
    <Button className="mr-6" onClick={() => setOpenForm(st => !st)}>Create Task</Button>
    </div>
    <div className="mx-6 max-x-sm text-xl">{data?.description}</div>
    <div className="flex font-bold text-md bg-white justify-end mr-6 mt-auto mb-6 w-fit ml-auto p-1 rounded-md">Created At: {data?.createdAt.split("T")[0]}</div>
    </div>
      </>
    )
}
