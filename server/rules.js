// Règles métier : des fonctions simples, sans HTTP.
const empruntsActifs = (loans, livreId) =>
  loans.filter((e) => e.livreId === livreId && !e.dateRetour).length;

const avecDisponibilite = (livre, loans) => {
  const loansActifs = empruntsActifs(loans, livre.id);
  return { ...livre, loansActifs, exemplairesDisponibles: livre.exemplairesTotal - loansActifs };
};

const estTexte = (valeur) => typeof valeur === 'string' && valeur.trim() !== '';

// Renvoie un message d'erreur, ou null si le livre est valide
function validerLivre(l) {
  if (!estTexte(l.titre)) return 'Le titre est obligatoire';
  if (!estTexte(l.auteur)) return "L'auteur est obligatoire";
  if (!estTexte(l.categorie)) return 'La catégorie est obligatoire';
  if (!Number.isInteger(l.exemplairesTotal) || l.exemplairesTotal < 1)
    return 'Le nombre total doit être un entier positif';
  return null;
}

module.exports = { empruntsActifs, avecDisponibilite, estTexte, validerLivre };
