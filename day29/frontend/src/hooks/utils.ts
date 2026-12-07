import type React from "react";
import type { CreateIssueRequest, Issue, Priority } from "@/types";
import { createIssueSchema } from "../zod/issueSchema";
import { ZodError } from "zod";
import addIssue from "@/api/issue";

export function filterIssue(searchInput: string, statusFilter: string, priorityFilter: string, isSortStatus: boolean, issues: Issue[]) {
    const filtered =  issues.filter(issue => {
        const searchFlag = issue.title.toLowerCase().includes(searchInput.toLowerCase())
        || issue.description.toLowerCase().includes(searchInput.toLowerCase())

        const statusFlag = statusFilter === '' || issue.status.toLowerCase().includes(statusFilter.toLowerCase()); 
        const priorityFlag = priorityFilter === '' || issue.priority.toLowerCase().includes(priorityFilter.toLowerCase());
        return searchFlag && statusFlag && priorityFlag
    })
    if(isSortStatus){
        filtered.sort((a,b) => a.status.localeCompare(b.status))
    }
    return filtered
}

interface Submission {
    event: React.FormEvent<HTMLFormElement>;
    setState:React.Dispatch<React.SetStateAction<Issue[]>>;
    setOpen: (open: boolean)=> void;
    setErrors: (errors: Record<string, string[]>) => void
    token: string | undefined;
}


export async function  handleSubmit({event, setState, setOpen, setErrors, token}: Submission) {
    event.preventDefault();
    const form = event.currentTarget;
    const formdata = new FormData(form);
    const title = String(formdata.get('title') ?? '');
    const description = String(formdata.get('description') ?? '');
    const project = String(formdata.get('project') ?? '');
    const priority = String(formdata.get('priority') ?? '') as Priority;

    const newIssue: CreateIssueRequest = {
        title,
        description,
        priority,
        project,
    };
    try {
        const validatedIssue = createIssueSchema.parse(newIssue)
        const createdIssue = await addIssue(validatedIssue, token);
        setState(prevIssues => [...prevIssues, createdIssue]);
        setErrors({});
        form.reset();
        setOpen(false);

    } catch (error) {
        if(error instanceof ZodError) {
            const errorsByField: Record<string, string[]> = {};
            for (const issue of error.issues) {
                const field = issue.path[0];
                if (typeof field === "string") {
                    (errorsByField[field] ??= []).push(issue.message);
                }
            }
            setErrors(errorsByField);
        } else {
            setErrors({
                form: [error instanceof Error ? error.message : "Could not create the issue."],
            });
        }
    }

}
