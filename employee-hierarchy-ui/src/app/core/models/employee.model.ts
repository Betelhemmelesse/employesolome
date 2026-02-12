export interface Employee {
  id: number;
  name: string;
  description?: string;
  parentId?: number | null;
}

export interface EmployeeTreeNode {
  employee: Employee;
  children: EmployeeTreeNode[];
  expanded: boolean;
  level: number;
}
