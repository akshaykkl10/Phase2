import { useAuth } from "@/context/AuthContext";
import { Link} from "react-router";
export default function RequireAuth({ children }: { children: React.ReactNode }) {
    const {isLoading, user, authError} = useAuth();
    console.log('RequireAuth: isLoading:', isLoading, 'user:', user, 'authError:', authError);
    if (isLoading) {
        return <div>Loading...</div>;
    }
    if (authError) {
        if(authError === 'TOKEN_EXPIRED') {
            return (
                <div>
                    {`Your session has expired. Please log in again.`}
                    <Link to="/login" state={{ message: authError }} replace>
                        Go to Login
                    </Link>
                </div>
            )
        }
        if(authError === 'INVALID_TOKEN') {
            return (
                <div>
                    {`Your token is invalid. Please log in again.`}
                    <Link to="/login" state={{ message: authError }} replace>
                        Go to Login
                    </Link>
                </div>
            )
        }
        return <div>Error: {authError}</div>;

    }
    return user ? <>{children}</> : <Link to="/login" replace>Go to Login</Link>;
}