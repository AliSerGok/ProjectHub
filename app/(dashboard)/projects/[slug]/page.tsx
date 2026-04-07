"use client"
import { useGetProject } from "@/hooks/use-get-project";
import { useParams } from "next/navigation";

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = useParams<{ slug: string }>()
    const {data, isLoading} = useGetProject(slug)
    console.log({ data });
    if (isLoading) return <div>Loading...</div>
    return (<div className="bg-yellow-200 max-w-3xl mx-auto h-9/10 rounded-md shadow-md">
        <h1 className="text-center p-8 font-bold text-md">{data?.name}</h1>
        </div>)
}
