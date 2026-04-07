
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth-session";
import { projectSchema } from "@/lib/schemas/project";

export async function GET() {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const projects = await prisma.project.findMany({
        where: {
            members: { some: { userId: session.user.id } },
        },
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(projects);
}

export async function POST(req: Request) {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const result = projectSchema.safeParse(await req.json());
    if (!result.success) {
        return NextResponse.json({ error: result.error.issues }, { status: 400 });
    }
    const { name, description, color } = result.data;

    let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const existing = await prisma.project.findUnique({ where: { slug } });
    if (existing) {
        slug = `${slug}-${Date.now()}`;
    }

    const project = await prisma.project.create({
        data: {
            name,
            description,
            slug,
            color,
            members: {
                create: {
                    userId: session.user.id,
                    role: "OWNER",
                },
            },
        },
    });

    return NextResponse.json(project, { status: 201 });
}