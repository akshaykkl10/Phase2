import '../styles/main.css';
import ProjectCard from "../components/ProjectCard/ProjectCard";
import EmptyState from '../components/EmptyState/EmptyState';
import { useProjects } from '@/hooks/useProjects';
import { useDocTitle } from '@/hooks/useDocTitle';
import LoadingState from '@/components/common/LoadingState/LoadingState';
import ErrorState from '@/components/common/ErrorState/ErrorState';

export default function Projects() {
    useDocTitle('Projects');
    const projects = useProjects();
    if (projects?.loading) {
        return <LoadingState />;
    }
    if (projects?.error) {
        return <ErrorState message={projects.error} onRetry={projects.reload} />;
    }
    return (
        <main>
            <section>
                <h2>Welcome !</h2>
            </section>
            <section id='projects'>
                {projects?.projects.length ? (
                    <>                
                        <div className="project-heading">
                            <h2>Projects</h2>
                        </div>
                        <div className="project-grid">
                            {projects.projects.map(project => (
                                <ProjectCard title={project.name} key={project.id}/>
                            ))}
                        </div>
                    </>
                ):(
                    <EmptyState title='No Projects' description='You have no Projects.'/>
                )}
            </section> 

        </main>
    )
}