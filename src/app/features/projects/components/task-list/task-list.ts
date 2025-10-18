import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css'],
})
export class TaskList {
  @Input() tasks: any[] = [];

  getStatusClass(status: string): string {
    switch (status) {
      case 'Terminé':
        return 'border-l-green-500 bg-green-50';
      case 'En cours':
        return 'border-l-blue-500 bg-blue-50';
      case 'En attente':
        return 'border-l-yellow-500 bg-yellow-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  }

  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'Haute':
        return 'bg-red-200 text-red-800';
      case 'Moyenne':
        return 'bg-yellow-200 text-yellow-800';
      case 'Basse':
        return 'bg-green-200 text-green-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  }
}
