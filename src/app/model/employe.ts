import { Projet } from "./projet";

export interface Employe {
    id?: number;       // optionnel lors de la création
    nom: string;
    prenom: string;
    email: string;
    tel: string;
    projets?: Projet[];  // optionnel
}
