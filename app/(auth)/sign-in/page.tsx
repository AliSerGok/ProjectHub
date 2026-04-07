"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    async function handleSignIn() {
        const {data, error} = await authClient.signIn.email({email, password})
        console.log({data, error})
        if (error) {
            setError(error.message ?? "An error occurred during sign in");
        }
        if (data) {
            router.push("/")    
        }
    }
    return (
        <Card className="w-full max-w-sm mx-auto mt-30">
            <CardHeader className="text-center text-blue-500 font-bold text-lg">Sign In</CardHeader>
            <CardContent className="flex flex-col gap-4">
                {error && <div className="text-red-500 mb-4">{error}</div>}
                <div>
                    <Label htmlFor="email" className="font-bold">Email</Label>
                    <Input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                </div>
                <div>
                    <Label htmlFor="password" className="font-bold">Password</Label>
                    <Input id="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </div>              
            </CardContent>
            <CardFooter>
                <Button onClick={handleSignIn}>Sign In</Button>
            </CardFooter>
        </Card>
    );
}
