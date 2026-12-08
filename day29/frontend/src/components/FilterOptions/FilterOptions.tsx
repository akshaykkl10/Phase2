import { Button } from "@/components/ui/button";

interface FilterProps {
    search: string;
    setSearch: (search: string) => void;
    status: string;
    setStatus: (status: string) => void;
    priority: string;
    setPriority: (priority: string) => void;
    isSortStatus: boolean;
    setSortStatus: (isSortStatus: boolean) => void;
    onClear: () => void;
}


export default function FilterInputs({search, setSearch, status, setStatus, priority, setPriority, isSortStatus, setSortStatus, onClear}: FilterProps) {
    return(
        <>
        <label htmlFor="search-input">Search issues:</label>
        <input type="search" name="search" id="search-input" onChange={(event) => setSearch(event.target.value)} placeholder='Title, description, project, or person' value={search}/>
        <label htmlFor="status-input">Status:</label>
        <select name="status" id="status-input" onChange={(event) => setStatus(event.target.value)} value={status} defaultValue={status}>
            <option value="">All statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
        </select>
        <label htmlFor="priority-input">Priority:</label>
        <select name="priority" id="priority-input" onChange={(event) => setPriority(event.target.value)} value={priority}>
            <option value="">All priorities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
        </select>
        <label htmlFor="project-sort">Sort by status: </label>
        <input className="border-blue-300 rounded h-4 w-4" type="checkbox" name="projectSort" id="project-sort" onChange={(event) => setSortStatus(event.target.checked)} checked={isSortStatus}/>
        <Button type="button" onClick={onClear}>Clear Filters</Button>
        </>
    )
}