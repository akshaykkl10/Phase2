import { Link } from "react-router";

export default function RestrictedPage() {
    return (
        <div>
            <h1>Restricted Page</h1>
            <p>This is a restricted page.</p>
        <Link to="/dashboard">Go to Dashboard</Link>
        </div>


    );
}