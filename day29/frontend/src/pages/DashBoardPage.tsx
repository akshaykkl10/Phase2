import '../styles/main.css';
import LoadingState from '@/components/common/LoadingState';
import { useProjects } from '@/hooks/useProjects';
import { useIssues } from '@/hooks/useIssues';
import ErrorState from '@/components/common/ErrorState';
import { useDocTitle } from '@/hooks/useDocTitle';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
    useDocTitle('Dashboard');
    const {user} = useAuth();
    const projectsState = useProjects();
    const issuesState = useIssues();

    if (projectsState?.loading || issuesState.loading) {
        return <LoadingState />
    }
    const error: string | null = projectsState?.error ? issuesState.error ? 'Both projects and issues failed to load.' : null : null;
    if (error) {
        return (
            <ErrorState
                message={error}
                onRetry={() => {
                    projectsState?.reload();
                    issuesState.reload();
                }}
            />
        );
    }
    return (
        <main>
            <section>
                <h2>Welcome !</h2>
            </section>
                    <section>
                        <h3>You have {issuesState.issues.length} Issues</h3>
                    </section>
            
            {user?.role === 'ADMIN' && (
                <>
                    <section>
                        <h3>Admin Section</h3>
                    </section>
                    <section>
                        <h3>You have {projectsState?.projects.length} Projects</h3>
                    </section>
                </>
            )}
            
        </main>
    )
}