import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-detail.component.html',
})
export class EmployeeDetailComponent implements OnInit {
  employee: Employee | null = null;
  parentEmployee: Employee | null = null;
  subordinates: Employee[] = [];
  allEmployees: Employee[] = [];
  isLoading = true;
  deleteConfirm = false;
  breadcrumbs: Employee[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadEmployee(id);
  }

  private loadEmployee(id: number): void {
    this.isLoading = true;

    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.allEmployees = employees;

        this.employeeService.getById(id).subscribe({
          next: (emp) => {
            this.employee = emp;
            this.subordinates = employees.filter((e) => e.parentId === emp.id);

            if (emp.parentId) {
              this.parentEmployee =
                employees.find((e) => e.id === emp.parentId) || null;
            }

            this.buildBreadcrumbs(emp, employees);
            this.isLoading = false;
          },
          error: () => {
            this.isLoading = false;
          },
        });
      },
    });
  }

  private buildBreadcrumbs(employee: Employee, allEmployees: Employee[]): void {
    const crumbs: Employee[] = [];
    let current: Employee | undefined = employee;

    while (current) {
      crumbs.unshift(current);
      current = current.parentId
        ? allEmployees.find((e) => e.id === current!.parentId)
        : undefined;
    }

    this.breadcrumbs = crumbs;
  }

  confirmDelete(): void {
    this.deleteConfirm = true;
  }

  cancelDelete(): void {
    this.deleteConfirm = false;
  }

  executeDelete(): void {
    if (!this.employee) return;
    this.employeeService.delete(this.employee.id).subscribe({
      next: () => {
        this.router.navigate(['/employees']);
      },
    });
  }
}
