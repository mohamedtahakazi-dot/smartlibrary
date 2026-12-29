import { useFocusEffect , useLocalSearchParams , useRouter } from "expo-router";
import { useCallback , useState } from "react";
import { ActivityIndicator , Alert , Pressable , ScrollView , StyleSheet , Text , View } from "react-native";
import BoutonPrincipal from "../../components/BoutonPrincipal";
import ChampTexte from "../../components/ChampTexte";
import { emprunterLivre , getLivre , supprimerLivre } from "../../services/api";
import { Livre } from "../../types/types";

export default function DetailLivre() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const id = Number(params.id);
  const [livre , setLivre] = useState<Livre | null>(null);
  const [etudiant , setEtudiant] = useState("");
  const [chargement , setChargement] = useState(true);
  const [erreur , setErreur] = useState("");

  async function charger() {
    setChargement(true);
    setErreur("");
    try {
    const data = await getLivre(id);
    setLivre(data);
    setChargement(false); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur");
    setChargement(false); } }

  useFocusEffect(useCallback(() => {
    charger(); } , [id]));

  async function emprunter() {
    if (etudiant.trim() === "") {
    setErreur("Écris le nom de l'étudiant");
    return; }
    try {
    await emprunterLivre(id , etudiant.trim());
    setEtudiant("");
    charger(); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur"); } }

  function supprimer() {
    Alert.alert("Supprimer" , "Supprimer ce livre ?" , [{ text : "Annuler" , style : "cancel" } , { text : "Supprimer" , style : "destructive" , onPress : async () => {
    try {
    await supprimerLivre(id);
    router.back(); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur"); } } }]); }

  if (chargement) {
    return (
    <View style={styles.centrePage}>
    <ActivityIndicator size="large" />
    </View> ) }

  if (!livre) {
    return (
    <View style={styles.centrePage}>
    <Text style={styles.erreur}>{erreur}</Text>
    <BoutonPrincipal titre="Réessayer" onPress={charger} />
    </View> ) }

  return (
  <ScrollView style={styles.page} contentContainerStyle={styles.contenu}>
    <Text style={styles.logo}>📚 SmartLibrary</Text>
    <Text style={styles.titre}>{livre.titre}</Text>
    <View style={styles.carte}>
    <View style={styles.couverture}><Text style={styles.couvertureTexte}>{livre.titre}</Text></View>
    <View style={styles.infos}>
    <Text style={styles.texte}>👤 Auteur :{"\n"}<Text style={styles.gras}>{livre.auteur}</Text></Text>
    <Text style={styles.texte}>📁 Catégorie :{"\n"}<Text style={styles.gras}>{livre.categorie}</Text></Text>
    <Text style={styles.texte}>📚 Disponibles :{"\n"}<Text style={styles.vert}>{livre.exemplairesDisponibles} sur {livre.exemplairesTotal}</Text></Text>
    <Text style={styles.texte}>🕐 Emprunts actifs :{"\n"}<Text style={styles.orange}>{livre.loansActifs}</Text></Text>
    </View>
    </View>
    {erreur !== "" ? <Text style={styles.erreur}>{erreur}</Text> : null}
    <ChampTexte label="Nom de l'étudiant" valeur={etudiant} onChangeText={setEtudiant} placeholder="Entrez le nom..." />
    <BoutonPrincipal titre="🔖 Emprunter" onPress={emprunter} />
    <Pressable style={styles.boutonModifier} onPress={() => router.push({ pathname : "/formulaire" , params : { id : livre.id } })}><Text style={styles.modifierTexte}>✏️ Modifier</Text></Pressable>
    <Pressable style={styles.boutonSupprimer} onPress={supprimer}><Text style={styles.supprimerTexte}>🗑️ Supprimer</Text></Pressable>
  </ScrollView> ) }

const styles = StyleSheet.create({
  page : { flex : 1 , backgroundColor : "#f6f7fc" } ,
  contenu : { padding : 16 , gap : 16 } ,
  centrePage : { flex : 1 , justifyContent : "center" , alignItems : "center" , gap : 12 , padding : 16 } ,
  logo : { textAlign : "center" , fontWeight : "bold" , color : "#17204a" } ,
  titre : { fontSize : 32 , fontWeight : "bold" , color : "#17204a" } ,
  carte : { flexDirection : "row" , gap : 16 , backgroundColor : "#eef2ff" , borderRadius : 18 , padding : 16 } ,
  couverture : { width : 120 , height : 170 , borderRadius : 12 , backgroundColor : "#123a6d" , justifyContent : "center" , alignItems : "center" , padding : 10 } ,
  couvertureTexte : { color : "white" , fontSize : 20 , fontWeight : "bold" , textAlign : "center" } ,
  infos : { flex : 1 , gap : 14 , justifyContent : "center" } ,
  texte : { color : "#555555" , lineHeight : 22 } ,
  gras : { color : "#17204a" , fontWeight : "bold" , fontSize : 16 } ,
  vert : { color : "#177245" , fontWeight : "bold" , fontSize : 16 } ,
  orange : { color : "#b45309" , fontWeight : "bold" , fontSize : 16 } ,
  erreur : { color : "red" , textAlign : "center" } ,
  boutonModifier : { borderWidth : 1 , borderColor : "#c7cdf5" , backgroundColor : "white" , paddingVertical : 14 , borderRadius : 14 , alignItems : "center" } ,
  modifierTexte : { color : "#2f3fd0" , fontSize : 16 , fontWeight : "bold" } ,
  boutonSupprimer : { backgroundColor : "#ffe4e4" , paddingVertical : 14 , borderRadius : 14 , alignItems : "center" } ,
  supprimerTexte : { color : "#b42318" , fontSize : 16 , fontWeight : "bold" } });
