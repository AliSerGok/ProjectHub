import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth-session";

export async function GET(req: Request, {params} : {params: Promise<{slug: string}>}){
    const {slug} = await params
    const session = await getSession()
    if (!session) return NextResponse.json({error: "Unauthorized"}, {status: 401})
    const project = await prisma.project.findUnique({
        where: {slug},
        include: {members: {include: {user: {select: {id: true, name: true, email: true}}}}, tasks: true}
})
if (!project) return NextResponse.json({ error: "Project Not Found"}, {status: 404})
return NextResponse.json(project)
}