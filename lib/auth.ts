import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth";
import { PrismaClient } from "@/app/generated/prisma/client";

const prisma = new PrismaClient({
    accelerateUrl: process.env.DATABASE_URL!
});

export const auth = betterAuth({
    database: prismaAdapter(prisma, {provider: "postgresql"}),
    emailAndPassword: {
        enabled: true,
    }

})