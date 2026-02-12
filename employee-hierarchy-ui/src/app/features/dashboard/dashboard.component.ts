import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee, EmployeeTreeNode } from '../../core/models/employee.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  username = '';
  employees: Employee[] = [];
  totalEmployees = 0;
  rootEmployees = 0;
  hierarchyDepth = 0;
  recentEmployees: Employee[] = [];
  isLoading = true;

  constructor(
    private authService: AuthService,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
    this.loadData();
  }

  private loadData(): void {
    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.totalEmployees = employees.length;
        this.rootEmployees = employees.filter(
          (e) => !e.parentId
        ).length;

        const tree = this.employeeService.buildTree(employees);
        this.hierarchyDepth = this.employeeService.getTreeDepth(tree);

        this.recentEmployees = [...employees].slice(-5).reverse();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }
}
