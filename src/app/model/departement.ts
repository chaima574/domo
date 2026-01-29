import { Projet } from './projet';

export interface Departement {
  id?: number;          // optionnel pour création
  nom: string;
  projets?: Projet[];   // <-- rendre optionnel
}
