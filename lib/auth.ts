import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth";
import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

export const auth = betterAuth({
    database: prismaAdapter(prisma, {provider: "postgresql"}),
    emailAndPassword: {
        enabled: true,
    },
    user:{
        additionalFields: {
            country:{type: "string", required: false},
            phone:{type: "string", required: false},
        }
    }

})