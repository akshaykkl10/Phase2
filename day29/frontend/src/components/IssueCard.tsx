import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { IssueSummary } from "@/hooks/apiTypes";


type IssueCardProps = {
    issue: IssueSummary;
}

const colourStyles: Record<string, string> = {
    green: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    yellow: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
    red: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    gray: "bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300"
};

const statusLabels: Record<IssueSummary["status"], string> = {
    OPEN: "Open",
    IN_PROGRESS: "In progress",
    RESOLVED: "Resolved",
    CLOSED: "Closed",
};

const priorityLabels: Record<IssueSummary["priority"], string> = {
    LOW: "Low",
    MEDIUM: "Medium",
    HIGH: "High",
    URGENT: "Urgent",
};

export default function IssueCard({ issue }: IssueCardProps) {
    const statusClass =
        issue.status === "RESOLVED" ? colourStyles.green :
        issue.status === "IN_PROGRESS" ? colourStyles.blue :
        colourStyles.gray;
    const priorityClass =
        issue.priority === "LOW" ? colourStyles.green :
        issue.priority === "MEDIUM" ? colourStyles.yellow :
        issue.priority === "HIGH" || issue.priority === "URGENT" ? colourStyles.red :
        colourStyles.gray;
    const assignee = issue.assigned_to?.name ?? "Unassigned";
    const initial = assignee === "Unassigned"
        ? "?"
        : assignee
            .split(" ")
            .reduce((result, word) => result + (word[0] || ""), "")
            .slice(0, 3)
            .toUpperCase();

    return (
        <Card id={`issue-${issue.id}`}>
            <CardHeader>
                <CardTitle>{issue.title}</CardTitle>
                <CardDescription>{issue.description ?? "No description provided."}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Project: {issue.project.name}</p>
                <div className="flex flex-col gap-1 justify-center items-center gap-1">
                   <div>
                    <span>Assignee:</span>
                        <Avatar className="relative inline-flex items-center group h-10 w-10 rounded-full cursor-pointer ">
                            <AvatarFallback>{initial}</AvatarFallback>
                            <span className="absolute left-12 z-50 bg-popover text-popover-foreground text-xs px-2 py-1 rounded-md shadow-md border opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                {assignee}
                            </span>
                        </Avatar>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-row flex-wrap items-center justify-center">
                <Badge variant='secondary' className={priorityClass}>{priorityLabels[issue.priority]}</Badge>
                <Badge variant='outline' className={statusClass}>{statusLabels[issue.status]}</Badge>
            </CardFooter>
        </Card>
    )
}