import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee, EmployeeTreeNode } from '../../../core/models/employee.model';
import { TreeNodeComponent } from './tree-node.component';

@Component({
  selector: 'app-employee-tree',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TreeNodeComponent],
  templateUrl: './employee-tree.component.html',
})
export class EmployeeTreeComponent implements OnInit {
  treeNodes: EmployeeTreeNode[] = [];
  allNodes: EmployeeTreeNode[] = [];
  employees: Employee[] = [];
  searchTerm = '';
  isLoading = true;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadTree();
  }

  private loadTree(): void {
    this.isLoading = true;
    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.treeNodes = this.employeeService.buildTree(employees);
        this.allNodes = this.treeNodes;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  expandAll(): void {
    this.setExpanded(this.treeNodes, true);
  }

  collapseAll(): void {
    this.setExpanded(this.treeNodes, false);
  }

  private setExpanded(nodes: EmployeeTreeNode[], expanded: boolean): void {
    nodes.forEach((node) => {
      node.expanded = expanded;
      if (node.children.length > 0) {
        this.setExpanded(node.children, expanded);
      }
    });
  }

  filterTree(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.treeNodes = this.employeeService.buildTree(this.employees);
      return;
    }

    const matchingIds = new Set<number>();
    this.employees.forEach((emp) => {
      if (
        emp.name.toLowerCase().includes(term) ||
        (emp.description && emp.description.toLowerCase().includes(term))
      ) {
        matchingIds.add(emp.id);
        // Also add all ancestors
        let current = emp;
        while (current.parentId) {
          matchingIds.add(current.parentId);
          const parent = this.employees.find((e) => e.id === current.parentId);
          if (parent) {
            current = parent;
          } else {
            break;
          }
        }
      }
    });

    const filtered = this.employees.filter((e) => matchingIds.has(e.id));
    this.treeNodes = this.employeeService.buildTree(filtered);
    this.setExpanded(this.treeNodes, true);
  }
}
