import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskList],
  templateUrl: './project-list.html',
  styleUrls: ['./project-list.css'],
})
export class ProjectListComponent {
  selectedProject: any = null;
  searchTerm: string = '';

  projects = [
    {
      name: 'Site Web E-commerce',
      description: "Développement d'une plateforme de vente en ligne avec Angular et Node.js",
      status: 'En cours',
      tasks: [
        { title: "Design de l'interface utilisateur", priority: 'Haute', status: 'Terminé' },
        { title: 'Intégration du système de paiement', priority: 'Haute', status: 'En cours' },
        { title: 'Tests de sécurité', priority: 'Moyenne', status: 'En attente' },
      ],
    },
    {
      name: 'Application Mobile',
      description: 'Application de gestion de tâches pour smartphones',
      status: 'En cours',
      tasks: [
        { title: 'Maquettes UI/UX', priority: 'Haute', status: 'Terminé' },
        { title: 'Développement fonctionnalités de base', priority: 'Haute', status: 'En cours' },
      ],
    },
    {
      name: 'Migration Base de Données',
      description: "Migration de l'ancienne base de données vers PostgreSQL",
      status: 'Terminé',
      tasks: [
        { title: "Analyse de l'existant", priority: 'Haute', status: 'Terminé' },
        { title: 'Script de migration', priority: 'Haute', status: 'Terminé' },
        { title: 'Tests de validation', priority: 'Moyenne', status: 'Terminé' },
      ],
    },
    {
      name: 'Formation Équipe',
      description: "Formation de l'équipe aux nouvelles technologies",
      status: 'En cours',
      tasks: [
        { title: 'Préparation du contenu', priority: 'Moyenne', status: 'Terminé' },
        { title: 'Sessions de formation Angular', priority: 'Haute', status: 'En cours' },
        { title: 'Évaluation des compétences', priority: 'Basse', status: 'En attente' },
      ],
    },
  ];

  // Getter to filter projects based on search term
  get filteredProjects() {
    if (!this.searchTerm) {
      return this.projects;
    }

    return this.projects.filter(
      (project) =>
        project.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        project.status.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  toggleProjectDetails(project: any): void {
    if (this.selectedProject === project) {
      // If clicking on the same project, hide details
      this.selectedProject = null;
    } else {
      // Show details for the clicked project
      this.selectedProject = project;
    }
  }

  // Clear search and reset selection
  clearSearch(): void {
    this.searchTerm = '';
    this.selectedProject = null;
  }

  // Calculate progress percentage for a project
  getProgress(project: any): number {
    if (!project.tasks || project.tasks.length === 0) {
      return 0;
    }
    return (
      (project.tasks.filter((t: any) => t.status === 'Terminé').length / project.tasks.length) * 100
    );
  }

  // Get progress color based on percentage
  getProgressColor(progress: number): string {
    if (progress === 100) return 'bg-green-500';
    if (progress >= 70) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  }

  // Get progress status text
  getProgressStatus(progress: number): string {
    if (progress === 100) return 'Terminé';
    if (progress >= 70) return 'Presque terminé';
    if (progress >= 40) return 'En bonne voie';
    if (progress > 0) return 'En cours';
    return 'Pas commencé';
  }

  // Helper methods for task counting
  getCompletedTasksCount(project: any): number {
    if (!project.tasks) return 0;
    return project.tasks.filter((t: any) => t.status === 'Terminé').length;
  }

  getInProgressTasksCount(project: any): number {
    if (!project.tasks) return 0;
    return project.tasks.filter((t: any) => t.status === 'En cours').length;
  }

  getPendingTasksCount(project: any): number {
    if (!project.tasks) return 0;
    return project.tasks.filter((t: any) => t.status === 'En attente').length;
  }

  getTotalTasksCount(project: any): number {
    return project.tasks ? project.tasks.length : 0;
  }
}
