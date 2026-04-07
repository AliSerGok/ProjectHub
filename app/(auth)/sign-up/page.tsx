"use client"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function SignUp () {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("")

    async function handleSignUp() {
        const {data, error} = await authClient.signUp.email({name, email, password})
        if (error) {
            setError(error.message ?? "An error occurred")
        }
        if (data) {
            setError("")
            router.push("/dashboard")
        }

    }
    return (
        <Card className="mx-auto w-full max-w-sm mt-30">
            <CardHeader className="font-bold text-lg text-center text-blue-500">Sign Up</CardHeader>
            <CardContent className="flex flex-col gap-4">
                {error && <div className="text-red-500 text-sm">{error}</div>}
                <div >
                    <Label htmlFor="name" className="font-bold">Name</Label>
                    <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="email" className="font-bold">Email</Label>
                    <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="password" className="font-bold">Password</Label>
                    <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSignUp}>Sign Up</Button>
            </CardFooter>
        </Card>
    )
}