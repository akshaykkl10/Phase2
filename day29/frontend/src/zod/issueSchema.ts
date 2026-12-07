import z from "zod";

export const createIssueSchema = z.object({
    title: z.string({
        message: "Title is required."
    }).trim().min(1, {
        message: "Enter characters for Title."
    }).max(500, {
        message: "Title exceeded 500 characters."
    }),

    description: z.string({
        message: "Description is required."
    }).trim().min(1, {
        message: "Enter characters for Description."
    }).max(5000, {
        message: "Description exceeded 5000 characters."
    }),

    priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT'], {
        message: " Priority must be 'Low' | 'Medium' | 'High' | 'Urgent'"
    }),

    project: z.string({
        message: "Project is required."
    }).trim().min(1, {
        message: "Enter characters for Project."
    }).max(500, {
        message: "Project exceeded 5000 characters."
    }),

})