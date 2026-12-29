import { Emprunt , Livre , NouveauLivre } from "../types/types";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

async function lireReponse(reponse : Response) {
  const data = await reponse.json();
  if (!reponse.ok) {
    throw new Error(data.message || "Erreur du serveur"); }
  return data; }

export async function getLivres() : Promise<Livre[]> {
  const reponse = await fetch(API_URL + "/books");
  return lireReponse(reponse); }

export async function getLivre(id : number) : Promise<Livre> {
  const reponse = await fetch(API_URL + "/books/" + id);
  return lireReponse(reponse); }

export async function ajouterLivre(livre : NouveauLivre) : Promise<Livre> {
  const reponse = await fetch(API_URL + "/books" , { method : "POST" , headers : { "Content-Type" : "application/json" } , body : JSON.stringify(livre) });
  return lireReponse(reponse); }

export async function modifierLivre(id : number , livre : NouveauLivre) : Promise<Livre> {
  const reponse = await fetch(API_URL + "/books/" + id , { method : "PUT" , headers : { "Content-Type" : "application/json" } , body : JSON.stringify(livre) });
  return lireReponse(reponse); }

export async function supprimerLivre(id : number) {
  const reponse = await fetch(API_URL + "/books/" + id , { method : "DELETE" });
  return lireReponse(reponse); }

export async function getEmprunts() : Promise<Emprunt[]> {
  const reponse = await fetch(API_URL + "/loans");
  return lireReponse(reponse); }

export async function emprunterLivre(livreId : number , etudiant : string) : Promise<Emprunt> {
  const reponse = await fetch(API_URL + "/loans" , { method : "POST" , headers : { "Content-Type" : "application/json" } , body : JSON.stringify({ livreId : livreId , etudiant : etudiant }) });
  return lireReponse(reponse); }

export async function retournerEmprunt(id : number) : Promise<Emprunt> {
  const reponse = await fetch(API_URL + "/loans/" + id + "/retour" , { method : "PATCH" });
  return lireReponse(reponse); }
