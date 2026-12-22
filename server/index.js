const express = require('express');
const cors = require('cors');
const { books, loans } = require('./data');
const { activeLoans, withAvailability, isText, validateBook } = require('./rules');

const app = express();
app.use(cors());
app.use(express.json());

const fail = (res, status, message) => res.status(status).json({ message });
const nextId = (list) => String(Math.max(0, ...list.map((x) => Number(x.id))) + 1);
const today = () => new Date().toISOString().slice(0, 10);

// On ne garde que les champs autorisés
const pickBook = (body) => ({
  title: body.title, author: body.author,
  category: body.category, totalCopies: body.totalCopies,
});

// ---------- Livres ----------
app.get('/books', (req, res) => {
  res.json(books.map((b) => withAvailability(b, loans)));
});

app.get('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) return fail(res, 404, 'Livre introuvable');
  res.json(withAvailability(book, loans));
});

app.post('/books', (req, res) => {
  const data = pickBook(req.body ?? {});
  const error = validateBook(data);
  if (error) return fail(res, 400, error);

  const book = { id: nextId(books), ...data };
  books.push(book);
  res.status(201).json(withAvailability(book, loans));
});

app.patch('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === req.params.id);
  if (!book) return fail(res, 404, 'Livre introuvable');

  // Anciennes valeurs, remplacées par celles qui sont envoyées
  const data = pickBook({ ...book, ...req.body });
  const error = validateBook(data);
  if (error) return fail(res, 400, error);
  if (data.totalCopies < activeLoans(loans, book.id))
    return fail(res, 409, 'Total inférieur au nombre d’emprunts actifs');

  Object.assign(book, data);
  res.json(withAvailability(book, loans));
});

app.delete('/books/:id', (req, res) => {
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return fail(res, 404, 'Livre introuvable');
  if (activeLoans(loans, req.params.id) > 0)
    return fail(res, 409, 'Suppression impossible : emprunt actif');

  books.splice(index, 1); // l'historique reste dans loans, avec bookTitle
  res.status(204).end();
});

// ---------- Emprunts ----------
app.get('/loans', (req, res) => {
  res.json(loans);
});

app.post('/loans', (req, res) => {
  const { bookId, borrower } = req.body ?? {};
  const book = books.find((b) => b.id === bookId);
  if (!book) return fail(res, 404, 'Livre introuvable');
  if (!isText(borrower)) return fail(res, 400, "Le nom de l'emprunteur est obligatoire");
  if (withAvailability(book, loans).available <= 0)
    return fail(res, 409, 'Aucun exemplaire disponible');

  const loan = {
    id: nextId(loans), bookId, bookTitle: book.title,
    borrower: borrower.trim(), loanDate: today(), returnDate: null,
  };
  loans.push(loan);
  res.status(201).json(loan);
});

app.patch('/loans/:id/return', (req, res) => {
  const loan = loans.find((l) => l.id === req.params.id);
  if (!loan) return fail(res, 404, 'Emprunt introuvable');
  if (loan.returnDate) return fail(res, 409, 'Cet emprunt est déjà retourné');

  loan.returnDate = today();
  res.json(loan);
});

// JSON mal écrit ou autre erreur : réponse en JSON
app.use((err, req, res, next) => fail(res, err.status || 500, 'Requête invalide'));

app.listen(3000, '0.0.0.0', () => console.log('API sur http://localhost:3000'));
