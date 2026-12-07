import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useAuth } from "@/context/AuthContext";
import { useProjects } from "@/hooks/useProjects";
import { handleSubmit } from "@/hooks/utils";
import type { Issue } from "@/types";
import type React from "react";
import { useState } from "react";

interface AddIssueProp {
    setState: React.Dispatch<React.SetStateAction<Issue[]>>;
}
export default function AddIssueDialogue({setState}: AddIssueProp) {
    const token = useAuth().token;
    const [open, setOpen] = useState(false)
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const projectState = useProjects();
    return(
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="text-white bg-gradient-to-r from-green-500 via-green-600 to-green-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-sm">Add Issue</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Enter Issue details</DialogTitle>
                <form onSubmit={(event) => {
                    void handleSubmit({event, setState, setOpen, setErrors, token})
                    
                }} id="add-issue-form">
                    {errors.form && (
                        <p role="alert" className="text-red-400">{errors.form.join(" ")}</p>
                    )}
                    <label htmlFor="title-input">Title</label>
                    <input className="border border-default-medium border-black/50" type="text" name="title" id="title-input" />
                    {errors.title && (<span className="block sm:inline text-red-400">{errors.title}</span>)}
                    <label htmlFor="description-input">Description</label>
                    <textarea className="border border-default-medium border-black/50" name="description" id="description-input"></textarea>
                    {errors.description && (<span className="block sm:inline text-red-400">{errors.description}</span>)}
                    <label htmlFor="project-input">Project</label>
                    <select className="border border-default-medium border-black/50" name="project" id="project-input">
                        {projectState?.projects.map((project) => (
                            <option key={project.id} value={project.id}>
                                {project.name}
                            </option>
                        ))}
                    </select>
                    {errors.project && (<span className="block sm:inline text-red-400">{errors.project}</span>)}
                    <label htmlFor="priority-input">Priority</label>
                    <select className="border border-default-medium border-black/50" name="priority" id="priority-input">
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                        <option value="URGENT">Urgent</option>
                    </select>
                    {errors.priority && (<span className="block sm:inline text-red-400">{errors.priority}</span>)}

                    <button className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-sm" type="submit">Add Issue</button>
                </form>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}