export type TaskStatus = "todo" | "doing" | "waiting" | "done";

// Raw hex (not CSS vars) so callers can append an alpha suffix, e.g. `${color}22`,
// the same trick nlpPriority.ts and AssigneeFilter use for tinted backgrounds.
export const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string }> = {
  todo: { label: "A Fazer", color: "#B4B4B4" },
  doing: { label: "Fazendo", color: "#648995" },
  waiting: { label: "Aguardando Retorno/Aprovação", color: "#8B73A4" },
  done: { label: "Concluído", color: "#CFA567" },
};

export const STATUSES: TaskStatus[] = ["todo", "doing", "waiting", "done"];

/** Which Kanban column a task currently belongs to. `completed` always wins over the stored status. */
export function taskColumn(task: { completed: boolean; status?: string }): TaskStatus {
  if (task.completed) return "done";
  return (task.status as TaskStatus | undefined) ?? "todo";
}
