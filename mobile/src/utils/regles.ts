import { Livre } from "../types/types";

export function livreDisponible(livre : Livre) {
  return livre.exemplairesDisponibles > 0; }

export function categoriesDesLivres(books : Livre[]) {
  const categories = books.map((livre) => livre.categorie);
  return ["Toutes" , ...new Set(categories)]; }

export function filtrerLivres(books : Livre[] , recherche : string , categorie : string , disponibilite : string) {
  const texte = recherche.trim().toLowerCase();
  return books.filter((livre) => {
    const bonTitre = livre.titre.toLowerCase().includes(texte);
    const bonAuteur = livre.auteur.toLowerCase().includes(texte);
    const bonneRecherche = bonTitre || bonAuteur;
    const bonneCategorie = categorie === "Toutes" || livre.categorie === categorie;
    let bonneDisponibilite = true;
    if (disponibilite === "Disponibles") {
    bonneDisponibilite = livre.exemplairesDisponibles > 0; }
    if (disponibilite === "Indisponibles") {
    bonneDisponibilite = livre.exemplairesDisponibles === 0; }
    return bonneRecherche && bonneCategorie && bonneDisponibilite; }); }

export function validerLivre(titre : string , auteur : string , categorie : string , exemplairesTotal : string) {
  if (titre.trim() === "") {
    return "Le titre est obligatoire"; }
  if (auteur.trim() === "") {
    return "L'auteur est obligatoire"; }
  if (categorie.trim() === "") {
    return "La catégorie est obligatoire"; }
  const totalNombre = Number(exemplairesTotal);
  if (exemplairesTotal.trim() === "" || Number.isNaN(totalNombre) || !Number.isInteger(totalNombre) || totalNombre < 0) {
    return "Le nombre total d'exemplaires est incorrect"; }
  return ""; }
