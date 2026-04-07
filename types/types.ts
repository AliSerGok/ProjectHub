export type Project = {
    id: string;
    name: string;
    description?: string;
    slug: string;
    color?: string;
    createdAt: string;
    updatedAt: string;
    members?: ProjectMember[];
    tasks?: Task[];
    labels?: Label[];
};

export type ProjectMember = {
    id: string;
    projectId: string;
    userId: string;
    role: "OWNER" | "ADMIN" | "MEMBER";
};

export type Task = {
    id: string;
    title: string;
    description?: string;
    status: "BACKLOG" | "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    order: number;
    dueDate?: string;
    projectId: string;
    assigneeId?: string;
    creatorId: string;
    createdAt: string;
    updatedAt: string;
};

export type Label = {
    id: string;
    name: string;
    color: string;
    projectId: string;
};

export type Comment = {
    id: string;
    content: string;
    taskId: string;
    authorId: string;
    createdAt: string;
    updatedAt: string;
};
