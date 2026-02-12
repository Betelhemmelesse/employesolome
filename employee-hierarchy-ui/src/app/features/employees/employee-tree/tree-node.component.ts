import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeTreeNode } from '../../../core/models/employee.model';

@Component({
  selector: 'app-tree-node',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="flex flex-col">
      @for (node of nodes; track node.employee.id) {
        <div class="flex flex-col">
          <!-- Node row -->
          <div
            class="group flex items-center gap-2 rounded-lg py-2 pr-3 transition-colors hover:bg-slate-50"
            [style.padding-left.px]="node.level * 28 + 8"
          >
            <!-- Expand/Collapse toggle -->
            @if (node.children.length > 0) {
              <button
                class="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded transition-colors hover:bg-slate-200"
                (click)="toggle(node)"
              >
                <svg
                  class="h-3.5 w-3.5 text-slate-500 transition-transform"
                  [class.rotate-90]="node.expanded"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            } @else {
              <div class="h-6 w-6 flex-shrink-0"></div>
            }

            <!-- Node content -->
            <div
              class="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-medium uppercase"
              [class]="
                node.children.length > 0
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-slate-100 text-slate-600'
              "
            >
              {{ node.employee.name.charAt(0) }}
            </div>

            <a
              [routerLink]="['/employees', node.employee.id]"
              class="min-w-0 flex-1 truncate text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors"
            >
              {{ node.employee.name }}
            </a>

            @if (node.employee.description) {
              <span
                class="hidden sm:inline truncate max-w-xs text-xs text-slate-400"
                >{{ node.employee.description }}</span
              >
            }

            @if (node.children.length > 0) {
              <span
                class="flex-shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500"
              >
                {{ node.children.length }}
              </span>
            }
          </div>

          <!-- Children (recursive) -->
          @if (node.expanded && node.children.length > 0) {
            <div class="relative">
              <!-- Visual connector line -->
              <div
                class="absolute top-0 bottom-0 border-l border-slate-200"
                [style.left.px]="node.level * 28 + 20"
              ></div>
              <app-tree-node [nodes]="node.children" />
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class TreeNodeComponent {
  @Input() nodes: EmployeeTreeNode[] = [];

  toggle(node: EmployeeTreeNode): void {
    node.expanded = !node.expanded;
  }
}
