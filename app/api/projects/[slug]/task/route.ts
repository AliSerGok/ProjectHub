import { getSession } from "@/lib/auth-session";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const session = await getSession()
    if (!session) return NextResponse.json({error: "Unauthorized"}, {status: 401})
    const {title, description, status, priority, dueDate, projectId, assigneeId} = await req.json();
    if (!title) return NextResponse.json({error: "Title is required"}, {status: 400})
    const res = await prisma.task.create({
        data: {
            title,
            description,
            status,
            priority,
            dueDate: dueDate ? new Date(dueDate) : undefined,
            projectId,
            assigneeId,
            creatorId: session.user.id,
        }
    })
    if(!res) return NextResponse.json({error: "Failed to create task"}, {status: 500})
    return NextResponse.json(res, {status: 201})
}