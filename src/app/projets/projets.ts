import { Component } from '@angular/core';
import { ProjetService } from '../service/projet';
import { Projet } from '../model/projet';
import { Departement } from '../model/departement';
import { Employe } from '../model/employe';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule } from '@angular/forms';
import * as bootstrap from 'bootstrap';
import { ToastService } from '../service/toast-service';
import { DepartementService } from '../service/departement-service';

@Component({
  selector: 'app-projets',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule, FormsModule],
  templateUrl: './projets.html',
  styleUrl: './projets.css'
})
export class Projets {

  projets: Projet[] = [];
  p = 1;
  keyword = '';
  errorMessage = '';

  // Pour modals
  modalAdd: any;
  modalEdit: any;
  modalDelete: any;

  selectedId?: number;
  editProjet?: Projet;

  // Champs formulaire
  nom = '';
  dateDebut: any;
  dateFin: any;
  departement: Departement = { id: 0, nom: '' };
  employes: Employe[] = [];
departements: Departement[] = [];

constructor(
  private projetService: ProjetService,
  private departementService: DepartementService,
  private toastService: ToastService
) {}

ngOnInit() {
  this.loadProjets();
  this.loadDepartements();
}
  loadProjets() {
  this.projetService.getProjets().subscribe({
    next: (data) => this.projets = data,
    error: (err) => console.error(err)
  });
}


loadDepartements() {
  this.departementService.getDepartements().subscribe({
    next: (data) => this.departements = data
  });
}

  filterProjets() {
    this.projetService.searchProjets(this.keyword).subscribe({
      next: (data) => this.projets = data,
      error: (err) => this.toastService.show(err.error, 'danger')
    });
  }

  /* --------------------------- ADD --------------------------- */

  openAddModal() {
    this.nom = '';
    this.dateDebut = '';
    this.dateFin = '';
    this.departement = { id: 0, nom: '' };

    const el = document.getElementById('addProjetModal');
    this.modalAdd = new bootstrap.Modal(el!);
    this.modalAdd.show();
  }

submitAdd(form: any) {
  if (form.invalid) return;

  const newProjet: Projet = {
    id: null,
    nom: this.nom,
    dateDebut: this.dateDebut,
    dateFin: this.dateFin,
    departement: {
      id: this.departement.id,
      nom: ''
    }, // ✔ seulement l'id
    employes: []
  };

  this.projetService.createProjet(newProjet).subscribe({
    next: () => {
      this.loadProjets();
      this.modalAdd.hide();
      this.toastService.show('Projet ajouté avec succès', 'success');
    },
    error: (err) => {
      console.error(err);
      this.toastService.show('Erreur lors de l’ajout', 'danger');
    }
  });
}




  /* --------------------------- EDIT --------------------------- */

  openEditModal(projet: Projet) {
    this.editProjet = { ...projet };

    const el = document.getElementById('editProjetModal');
    this.modalEdit = new bootstrap.Modal(el!);
    this.modalEdit.show();
  }

 submitEdit() {
  if (!this.editProjet || this.editProjet.id == null) return;

  this.projetService.updateProjet(this.editProjet.id, this.editProjet).subscribe({
    next: () => {
      this.loadProjets();
      this.modalEdit.hide();
      this.toastService.show('Projet modifié avec succès', 'success');
    },
    error: (err) => this.toastService.show(err.error, 'danger')
  });
}


  /* --------------------------- DELETE --------------------------- */

 openDeleteModal(id: number | null | undefined) {
  if (!id) return; // sécurité
  this.selectedId = id;
  const el = document.getElementById('deleteProjetModal');
  this.modalDelete = new bootstrap.Modal(el!);
  this.modalDelete.show();
}


  confirmDelete() {
  if (this.selectedId == null) return;

  this.projetService.deleteProjet(this.selectedId).subscribe({
    next: () => {
      this.loadProjets();
      this.modalDelete.hide();
      this.toastService.show('Projet supprimé', 'success');
    },
    error: (err) => this.toastService.show(err.error, 'danger')
  });
}


}
