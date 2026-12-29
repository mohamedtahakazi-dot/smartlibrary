export type Livre = { id : number , titre : string , auteur : string , categorie : string , exemplairesTotal : number , exemplairesDisponibles : number , loansActifs : number };
export type NouveauLivre = { titre : string , auteur : string , categorie : string , exemplairesTotal : number };
export type Emprunt = { id : number , livreId : number , titreLivre : string , etudiant : string , dateEmprunt : string , dateRetour : string | null };
