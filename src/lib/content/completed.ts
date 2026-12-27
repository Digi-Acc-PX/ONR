/** A CMS project is completed when its status reads "Completed". */
export const COMPLETED_STATUS = "Completed";

export function isCompletedProject(project: { status_label?: string | null }): boolean {
  return (project.status_label || "").trim().toLowerCase() === "completed";
}
