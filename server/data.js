let books = [
  { id : 1 , titre : "Python" , auteur : "A. Karim" , categorie : "Informatique" , exemplairesTotal : 3 } ,
  { id : 2 , titre : "réseaux" , auteur : "Andrew Tanenbaum" , categorie : "Informatique" , exemplairesTotal : 2 } ,
  { id : 3 , titre : "Algèbre" , auteur : "S. Benali" , categorie : "Mathématiques" , exemplairesTotal : 4 } ,
  { id : 4 , titre : "Machine Learning" , auteur : "Robert C. Martin" , categorie : "Informatique" , exemplairesTotal : 3 } ,
  { id : 5 , titre : "Enlish" , auteur : "Antoine de Saint-Exupéry" , categorie : "Littérature" , exemplairesTotal : 2 } ,
  { id : 6 , titre : "Bases de données" , auteur : "M. El Amrani" , categorie : "Informatique" , exemplairesTotal : 3 } ,
  { id : 7 , titre : "Analyse" , auteur : "H. Alaoui" , categorie : "Mathématiques" , exemplairesTotal : 2 } ,
  { id : 8 , titre : "French" , auteur : "R. Bennani" , categorie : "Histoire" , exemplairesTotal : 1 } ];

let loans = [
  { id : 1 , livreId : 1 , titreLivre : "Python" , etudiant : "Sara El Amrani" , dateEmprunt : "2026-12-05" , dateRetour : null } ,
  { id : 2 , livreId : 1 , titreLivre : "Python" , etudiant : "Yassine Alaoui" , dateEmprunt : "2026-12-06" , dateRetour : null } ,
  { id : 3 , livreId : 2 , titreLivre : "réseaux" , etudiant : "Omar Haddad" , dateEmprunt : "2026-12-06" , dateRetour : null } ,
  { id : 4 , livreId : 2 , titreLivre : "réseaux" , etudiant : "Lina Amrani" , dateEmprunt : "2026-12-07" , dateRetour : null } ,
  { id : 5 , livreId : 3 , titreLivre : "Algèbre" , etudiant : "Nadia Bennani" , dateEmprunt : "2026-12-08" , dateRetour : null } ,
  { id : 6 , livreId : 3 , titreLivre : "Algèbre" , etudiant : "Adam El Fassi" , dateEmprunt : "2026-12-09" , dateRetour : null } ,
  { id : 7 , livreId : 6 , titreLivre : "Bases de données" , etudiant : "Karim Nasser" , dateEmprunt : "2026-12-10" , dateRetour : null } ,
  { id : 8 , livreId : 1 , titreLivre : "Python" , etudiant : "Meryem Bennis" , dateEmprunt : "2026-11-20" , dateRetour : "2026-12-04" } ,
  { id : 9 , livreId : 4 , titreLivre : "Machine Learning" , etudiant : "Omar Haddad" , dateEmprunt : "2026-11-25" , dateRetour : "2026-12-10" } ,
  { id : 10 , livreId : 5 , titreLivre : "Analyse" , etudiant : "Lina Amrani" , dateEmprunt : "2026-11-28" , dateRetour : "2026-12-12" } ];

module.exports = { books, loans };
