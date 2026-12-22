// Règles métier : des fonctions simples, sans HTTP.
const activeLoans = (loans, bookId) =>
  loans.filter((l) => l.bookId === bookId && !l.returnDate).length;

const withAvailability = (book, loans) =>
  ({ ...book, available: book.totalCopies - activeLoans(loans, book.id) });

const isText = (value) => typeof value === 'string' && value.trim() !== '';

// Renvoie un message d'erreur, ou null si le livre est valide
function validateBook(b) {
  if (!isText(b.title)) return 'Le titre est obligatoire';
  if (!isText(b.author)) return "L'auteur est obligatoire";
  if (!isText(b.category)) return 'La catégorie est obligatoire';
  if (!Number.isInteger(b.totalCopies) || b.totalCopies < 1)
    return 'Le nombre total doit être un entier positif';
  return null;
}

module.exports = { activeLoans, withAvailability, isText, validateBook };
