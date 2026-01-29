import { Departement } from "./departement";
import { Employe } from "./employe";

export interface Projet {
    id?: number | null;   // ✔ accepte null ou undefined
    nom: string;
    dateDebut: Date;
    dateFin: Date;
    departement: Departement;
    employes: Employe[];
}
