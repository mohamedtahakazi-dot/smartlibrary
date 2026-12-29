const express = require('express');
const cors = require('cors');
const { books, loans } = require('./data');
const { empruntsActifs, avecDisponibilite, estTexte, validerLivre } = require('./rules');

const app = express();
app.use(cors());
app.use(express.json());

const refuser = (res, code, message) => res.status(code).json({ message });
const nouvelId = (liste) => Math.max(0, ...liste.map((x) => x.id)) + 1;
const aujourdhui = () => new Date().toISOString().slice(0, 10);
const trouver = (liste, id) => liste.find((x) => x.id === Number(id));

// On ne garde que les champs autorisés
const champsLivre = ({ titre, auteur, categorie, exemplairesTotal }) =>
  ({ titre, auteur, categorie, exemplairesTotal });

// ---------- Livres ----------
app.get('/books', (req, res) => {
  res.json(books.map((l) => avecDisponibilite(l, loans)));
});

app.get('/books/:id', (req, res) => {
  const livre = trouver(books, req.params.id);
  if (!livre) return refuser(res, 404, 'Livre introuvable');
  res.json(avecDisponibilite(livre, loans));
});

app.post('/books', (req, res) => {
  const donnees = champsLivre(req.body ?? {});
  const erreur = validerLivre(donnees);
  if (erreur) return refuser(res, 400, erreur);

  const livre = { id: nouvelId(books), ...donnees };
  books.push(livre);
  res.status(201).json(avecDisponibilite(livre, loans));
});

app.put('/books/:id', (req, res) => {
  const livre = trouver(books, req.params.id);
  if (!livre) return refuser(res, 404, 'Livre introuvable');

  const donnees = champsLivre(req.body ?? {});
  const erreur = validerLivre(donnees);
  if (erreur) return refuser(res, 400, erreur);
  if (donnees.exemplairesTotal < empruntsActifs(loans, livre.id))
    return refuser(res, 409, 'Total inférieur au nombre d’emprunts actifs');

  Object.assign(livre, donnees);
  res.json(avecDisponibilite(livre, loans));
});

app.delete('/books/:id', (req, res) => {
  const livre = trouver(books, req.params.id);
  if (!livre) return refuser(res, 404, 'Livre introuvable');
  if (empruntsActifs(loans, livre.id) > 0)
    return refuser(res, 409, 'Suppression impossible : emprunt actif');

  books.splice(books.indexOf(livre), 1); // l'historique reste, avec titreLivre
  res.json({ message: 'Livre supprimé' });
});

// ---------- Emprunts ----------
app.get('/loans', (req, res) => {
  res.json(loans);
});

app.post('/loans', (req, res) => {
  const { livreId, etudiant } = req.body ?? {};
  const livre = trouver(books, livreId);
  if (!livre) return refuser(res, 404, 'Livre introuvable');
  if (!estTexte(etudiant)) return refuser(res, 400, "Le nom de l'étudiant est obligatoire");
  if (avecDisponibilite(livre, loans).exemplairesDisponibles <= 0)
    return refuser(res, 409, 'Aucun exemplaire disponible');

  const emprunt = {
    id: nouvelId(loans), livreId: livre.id, titreLivre: livre.titre,
    etudiant: etudiant.trim(), dateEmprunt: aujourdhui(), dateRetour: null,
  };
  loans.push(emprunt);
  res.status(201).json(emprunt);
});

app.patch('/loans/:id/retour', (req, res) => {
  const emprunt = trouver(loans, req.params.id);
  if (!emprunt) return refuser(res, 404, 'Emprunt introuvable');
  if (emprunt.dateRetour) return refuser(res, 409, 'Cet emprunt est déjà retourné');

  emprunt.dateRetour = aujourdhui();
  res.json(emprunt);
});

app.use((err, req, res, next) => refuser(res, err.status || 500, 'Requête invalide'));

app.listen(3000, '0.0.0.0', () => console.log('API sur http://localhost:3000'));
