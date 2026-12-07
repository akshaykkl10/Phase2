import { useAuth } from "@/context/AuthContext";
import RestrictedPage from "@/pages/RestrictedPage";
import type { Role } from "@/types";

export default function RequireRole({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: Role[] }) {
    const { user } = useAuth();
    if (!user) {
        return <div>You are not logged in.</div>;
    }
    if (!allowedRoles.includes(user.role)) {
        return <RestrictedPage />;
    }
    return <>{children}</>;
}