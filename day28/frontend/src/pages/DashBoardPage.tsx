import '../styles/main.css';
import LoadingState from '@/components/common/LoadingState';
import { useProjects } from '@/hooks/useProjects';
import { useIssues } from '@/hooks/useIssues';
import ErrorState from '@/components/common/ErrorState';
import { useDocTitle } from '@/hooks/useDocTitle';

export default function Dashboard() {
    useDocTitle('Dashboard');
    const projectsState = useProjects();
    const issuesState = useIssues();

    if (projectsState.loading || issuesState.loading) {
        return <LoadingState />
    }
    const error = projectsState.error ?? issuesState.error;
    if (error) {
        return (
            <ErrorState
                message={error}
                onRetry={() => {
                    projectsState.reload();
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
                <h3>You have {projectsState.projects.length} Projects</h3>
            </section>
            <section>
                <h3>You have {issuesState.issues.length} Issues</h3>
            </section>
        </main>
    )
}