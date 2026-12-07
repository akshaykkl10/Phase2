import { useAuth } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { useNavigate } from "react-router";


export default function LoginCard() {
    const navigate = useNavigate();
    const {login, isLoading} = useAuth();
    const [error, setError] = useState<string | null>(null);
    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const formDate = new FormData(event.currentTarget);
        const email = formDate.get('email') as string;
        const password = formDate.get('password') as string;
        if (email.trim() === "" || password.trim() === "") {
            setError("Email and password are required.");
            return;
        }
        try {
            setError(null);
            await login(email, password);
            navigate('/dashboard', {replace: true});
        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed.");
        } 
    }
    return(
        <Card className="w-full max-w-md mx-1">
            <CardHeader>
                <CardTitle>Login</CardTitle>
            </CardHeader>
            <CardContent>
                <form className="grid grid-cols-[120px_1fr] gap-4 items-start max-w-md" onSubmit={handleSubmit}>
                    <label htmlFor="email" className="font-medium">Email</label>
                    <input type="email" name="email" id="email" className="border border-black rounded-md px-3 py-2" />

                    <label htmlFor="password" className="font-medium">Password</label>
                    <input type="password" name="password" id="password" className="border border-black rounded-md px-3 py-2" />
                    <button className="border border-black rounded-md px-3 py-3" type="submit" disabled={isLoading}>
                        {isLoading ? "Logging in..." : "Submit"}
                    </button>
                </form>   
                {error && <p className="text-red-500 mt-2">{error}</p>}                  
            </CardContent>
        </Card>
    )
}