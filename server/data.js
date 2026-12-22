// Données fictives, gardées en mémoire : elles reviennent à zéro au redémarrage.
const book = (id, title, author, category, totalCopies) =>
  ({ id, title, author, category, totalCopies });

const books = [
  book('1', 'Python pratique', 'A. Karim', 'Informatique', 3),
  book('2', 'Réseaux', 'S. Amrani', 'Informatique', 1),
  book('3', 'Algèbre linéaire', 'M. Idrissi', 'Mathématiques', 2),
  book('4', 'Bases de données', 'L. Bennani', 'Informatique', 4),
  book('5', 'Probabilités', 'H. Alaoui', 'Mathématiques', 2),
  book('6', 'Génie logiciel', 'N. Tazi', 'Informatique', 3),
  book('7', 'Anglais technique', 'R. Fassi', 'Langues', 5),
  book('8', 'Mécanique', 'Y. Chraibi', 'Physique', 2),
];

// returnDate = null : l'emprunt est encore actif
const loan = (id, bookId, borrower, loanDate, returnDate = null) => ({
  id, bookId, bookTitle: books.find((b) => b.id === bookId).title,
  borrower, loanDate, returnDate,
});

const loans = [
  loan('1', '1', 'Étudiant A', '2026-12-05'),
  loan('2', '1', 'Étudiant B', '2026-12-08'),
  loan('3', '2', 'Étudiant C', '2026-12-06'),
  loan('4', '3', 'Étudiant D', '2026-11-10', '2026-11-20'),
  loan('5', '7', 'Étudiant E', '2026-11-15', '2026-11-29'),
];

module.exports = { books, loans };
