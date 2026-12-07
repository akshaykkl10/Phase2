import '../styles/main.css';
import IssueCard from '../components/IssueCard/IssueCard';
import EmptyState from '../components/EmptyState/EmptyState';
import { useIssues } from '@/hooks/useIssues';
import LoadingState from '@/components/common/LoadingState/LoadingState';
import ErrorState from '@/components/common/ErrorState/ErrorState';
import { useDocTitle } from '@/hooks/useDocTitle';
import { useSearchParams } from 'react-router';
import FilterInputs from '@/components/FilterOptions/FilterOptions';
import { useDebounce } from '@/hooks/useDebounce';
import { filterIssues } from '@/hooks/issueFilters';
import AddIssueDialogue from '@/components/AddIssueDialogue/AddIssueDialogue';

export default function Issues() {
    useDocTitle('Issues');
    const issueState = useIssues();
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("search") ?? "";
    const status = searchParams.get("status") ?? "";
    const priority = searchParams.get("priority") ?? "";
    const isSortStatus = searchParams.get("sortByStatus") === "true";
    const debouncedSearch = useDebounce(search, 250);

    function updateFilter(name: string, value: string) {
        const nextParams = new URLSearchParams(searchParams);
        if (value) {
            nextParams.set(name, value);
        } else {
            nextParams.delete(name);
        }
        setSearchParams(nextParams, { replace: true });
    }

    function clearFilters() {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("search");
        nextParams.delete("status");
        nextParams.delete("priority");
        nextParams.delete("sortByStatus");
        setSearchParams(nextParams, { replace: true });
    }

    const visibleIssues = filterIssues(issueState.issues, {
        search: debouncedSearch,
        status,
        priority,
        sortByStatus: isSortStatus,
    });

    if (issueState.loading) {
        return <LoadingState />
    }
    if (issueState.error) {
        return (
            <ErrorState
                message={issueState.error}
                onRetry={() => {
                    issueState.reload();
                }}
            />
        );
    }
    return (
        <main>
            <section>
                <AddIssueDialogue setState={issueState.setIssues} />
            </section>
            <section>
                <FilterInputs
                    search={search}
                    setSearch={value => updateFilter("search", value)}
                    status={status}
                    setStatus={value => updateFilter("status", value)}
                    priority={priority}
                    setPriority={value => updateFilter("priority", value)}
                    isSortStatus={isSortStatus}
                    setSortStatus={value => updateFilter("sortByStatus", value ? "true" : "")}
                    onClear={clearFilters}
                />
            </section>
            {visibleIssues.length ? (
                <>
                    <section id='issues'>
                        <div className="issue-heading">
                            <h2>Issues</h2>
                        </div>
                        <div className="issue-grid">
                            {visibleIssues.map(issue => (
                                <IssueCard issue={issue} key={issue.id} />
                            ))}
                        </div>
                    </section>
                </>
            ): issueState.issues.length === 0 ? (
                <EmptyState title='No issues currently' description='You have no issues to work on.'/>
            ) : (
                <EmptyState
                    title='No matching issues'
                    description='Try changing or clearing the search and filters.'
                />
            )}
        </main>
    )
}