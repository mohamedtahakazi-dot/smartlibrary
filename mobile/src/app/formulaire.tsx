import { useLocalSearchParams , useRouter } from "expo-router";
import { useEffect , useState } from "react";
import { ScrollView , StyleSheet , Text } from "react-native";
import BoutonPrincipal from "../components/BoutonPrincipal";
import ChampTexte from "../components/ChampTexte";
import { ajouterLivre , getLivre , modifierLivre } from "../services/api";

export default function Formulaire() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = params.id ? Number(params.id) : null;
  const [titre , setTitre] = useState("");
  const [auteur , setAuteur] = useState("");
  const [categorie , setCategorie] = useState("");
  const [exemplaires , setExemplaires] = useState("");
  const [erreur , setErreur] = useState("");

  useEffect(() => {
    async function charger() {
    if (id === null) {
    return; }
    try {
    const livre = await getLivre(id);
    setTitre(livre.titre);
    setAuteur(livre.auteur);
    setCategorie(livre.categorie);
    setExemplaires(livre.exemplairesTotal.toString()); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur"); } }
    charger(); } , [id]);

  async function enregistrer() {
    const total = Number(exemplaires);
    if (titre.trim() === "" || auteur.trim() === "" || categorie.trim() === "" || !Number.isInteger(total) || total <= 0) {
    setErreur("Remplis tous les champs, avec un nombre d'exemplaires positif");
    return; }
    try {
    const nouveau = { titre : titre.trim() , auteur : auteur.trim() , categorie : categorie.trim() , exemplairesTotal : total };
    if (id === null) {
    await ajouterLivre(nouveau);
    } else {
    await modifierLivre(id , nouveau); }
    router.back(); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur"); } }

  return (
  <ScrollView style={styles.page} contentContainerStyle={styles.contenu}>
    <Text style={styles.logo}>📚 SmartLibrary</Text>
    <Text style={styles.titre}>{id === null ? "Ajouter un livre" : "Modifier le livre"}</Text>
    <Text style={styles.sousTitre}>Remplissez les informations du livre</Text>
    {erreur !== "" ? <Text style={styles.erreur}>{erreur}</Text> : null}
    <ChampTexte label="Titre" valeur={titre} onChangeText={setTitre} placeholder="📖 Entrez le titre du livre" />
    <ChampTexte label="Auteur" valeur={auteur} onChangeText={setAuteur} placeholder="👤 Entrez le nom de l'auteur" />
    <ChampTexte label="Catégorie" valeur={categorie} onChangeText={setCategorie} placeholder="📁 Ex : Informatique" />
    <ChampTexte label="Exemplaires total" valeur={exemplaires} onChangeText={setExemplaires} placeholder="Entrez le nombre d'exemplaires" keyboardType="numeric" />
    <BoutonPrincipal titre="✓ Enregistrer" onPress={enregistrer} />
  </ScrollView> ) }

const styles = StyleSheet.create({
  page : { flex : 1 , backgroundColor : "#f6f7fc" } ,
  contenu : { padding : 16 , gap : 16 } ,
  logo : { textAlign : "center" , fontWeight : "bold" , color : "#17204a" } ,
  titre : { fontSize : 32 , fontWeight : "bold" , color : "#17204a" } ,
  sousTitre : { color : "#555555" } ,
  erreur : { color : "red" , textAlign : "center" } });
