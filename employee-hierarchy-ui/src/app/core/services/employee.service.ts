import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Employee, EmployeeTreeNode } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly apiUrl = `${environment.apiUrl}/employees`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

  create(employee: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  update(id: number, employee: Employee): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, employee);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  buildTree(employees: Employee[]): EmployeeTreeNode[] {
    const map = new Map<number, EmployeeTreeNode>();
    const roots: EmployeeTreeNode[] = [];

    employees.forEach((emp) => {
      map.set(emp.id, {
        employee: emp,
        children: [],
        expanded: true,
        level: 0,
      });
    });

    employees.forEach((emp) => {
      const node = map.get(emp.id)!;
      if (emp.parentId && map.has(emp.parentId)) {
        const parent = map.get(emp.parentId)!;
        node.level = parent.level + 1;
        parent.children.push(node);
      } else {
        roots.push(node);
      }
    });

    return roots;
  }

  getTreeDepth(nodes: EmployeeTreeNode[]): number {
    if (nodes.length === 0) return 0;
    return (
      1 + Math.max(0, ...nodes.map((n) => this.getTreeDepth(n.children)))
    );
  }

  findParentName(employees: Employee[], parentId: number | null | undefined): string {
    if (!parentId) return 'None (Root)';
    const parent = employees.find((e) => e.id === parentId);
    return parent ? parent.name : 'Unknown';
  }
}
