import { useFocusEffect , useRouter } from "expo-router";
import { useCallback , useState } from "react";
import { ActivityIndicator , Pressable , ScrollView , StyleSheet , Text , View } from "react-native";
import BoutonPrincipal from "../../components/BoutonPrincipal";
import { getEmprunts , getLivres } from "../../services/api";
import { Livre } from "../../types/types";

export default function Accueil() {
  const router = useRouter();
  const [books , setLivres] = useState<Livre[]>([]);
  const [actifs , setActifs] = useState(0);
  const [retours , setRetours] = useState(0);
  const [chargement , setChargement] = useState(true);
  const [erreur , setErreur] = useState("");

  async function charger() {
    setChargement(true);
    setErreur("");
    try {
    const dataLivres = await getLivres();
    const dataEmprunts = await getEmprunts();
    setLivres(dataLivres);
    setActifs(dataEmprunts.filter((emprunt) => emprunt.dateRetour === null).length);
    setRetours(dataEmprunts.filter((emprunt) => emprunt.dateRetour !== null).length);
    setChargement(false); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur");
    setChargement(false); } }

  useFocusEffect(useCallback(() => {
    charger(); } , []));

  const disponibles = books.reduce((total , livre) => total + livre.exemplairesDisponibles , 0);

  return (
  <ScrollView style={styles.page} contentContainerStyle={styles.contenu}>
    <Text style={styles.logo}>📚 SmartLibrary</Text>
    <View style={styles.banniere}>
    <Text style={styles.bonjour}>Bonjour 👋</Text>
    <Text style={styles.banniereTexte}>Gérez vos books facilement.</Text>
    </View>
    {chargement ? <ActivityIndicator size="large" /> : erreur !== "" ? <View style={styles.centre}><Text style={styles.erreur}>{erreur}</Text><BoutonPrincipal titre="Réessayer" onPress={charger} /></View> : <View style={styles.zone}>
    <View style={styles.indicateurs}>
    <View style={[styles.indicateur , styles.bleu]}><Text style={styles.nombre}>📖 {books.length}</Text><Text>Livres</Text></View>
    <View style={[styles.indicateur , styles.vert]}><Text style={styles.nombre}>✓ {disponibles}</Text><Text>Disponibles</Text></View>
    <View style={[styles.indicateur , styles.orange]}><Text style={styles.nombre}>🕐 {actifs}</Text><Text>Emprunts actifs</Text></View>
    <View style={[styles.indicateur , styles.violet]}><Text style={styles.nombre}>↩ {retours}</Text><Text>Retours</Text></View>
    </View>
    <Text style={styles.section}>Livres récents</Text>
    {books.slice(0 , 2).map((livre) => (
    <Pressable key={livre.id} style={styles.recent} onPress={() => router.push({ pathname : "/livre/[id]" , params : { id : livre.id } })}>
    <View style={styles.couverture}><Text style={styles.couvertureTexte}>{livre.titre}</Text></View>
    <View style={styles.recentInfos}><Text style={styles.recentTitre}>{livre.titre}</Text><Text style={styles.texte}>{livre.auteur} · {livre.categorie}</Text></View>
    <Text style={[styles.badge , livre.exemplairesDisponibles > 0 ? styles.badgeVert : styles.badgeRouge]}>{livre.exemplairesDisponibles > 0 ? "Disponible" : "Indisponible"}</Text>
    </Pressable> ))}
    </View>}
  </ScrollView> ) }

const styles = StyleSheet.create({
  page : { flex : 1 , backgroundColor : "#f6f7fc" } ,
  contenu : { padding : 16 , gap : 16 } ,
  logo : { fontSize : 24 , fontWeight : "bold" , color : "#17204a" } ,
  banniere : { backgroundColor : "#2f3fd0" , borderRadius : 20 , padding : 22 , gap : 6 } ,
  bonjour : { color : "white" , fontSize : 28 , fontWeight : "bold" } ,
  banniereTexte : { color : "white" , fontSize : 16 } ,
  zone : { gap : 16 } ,
  indicateurs : { flexDirection : "row" , flexWrap : "wrap" , gap : 12 } ,
  indicateur : { width : "47%" , borderRadius : 16 , padding : 16 , gap : 4 } ,
  bleu : { backgroundColor : "#e3efff" } ,
  vert : { backgroundColor : "#dcf7e3" } ,
  orange : { backgroundColor : "#ffedd5" } ,
  violet : { backgroundColor : "#eee7ff" } ,
  nombre : { fontSize : 26 , fontWeight : "bold" , color : "#17204a" } ,
  section : { fontSize : 20 , fontWeight : "bold" , color : "#17204a" } ,
  recent : { flexDirection : "row" , alignItems : "center" , gap : 12 , backgroundColor : "white" , borderRadius : 16 , padding : 12 } ,
  couverture : { width : 56 , height : 72 , borderRadius : 8 , backgroundColor : "#123a6d" , justifyContent : "center" , alignItems : "center" , padding : 5 } ,
  couvertureTexte : { color : "white" , fontSize : 10 , fontWeight : "bold" , textAlign : "center" } ,
  recentInfos : { flex : 1 , gap : 4 } ,
  recentTitre : { fontWeight : "bold" , color : "#17204a" } ,
  texte : { color : "#555555" } ,
  badge : { paddingHorizontal : 10 , paddingVertical : 4 , borderRadius : 10 , overflow : "hidden" , fontWeight : "bold" } ,
  badgeVert : { backgroundColor : "#d9f5df" , color : "#177245" } ,
  badgeRouge : { backgroundColor : "#ffe0e0" , color : "#b42318" } ,
  centre : { gap : 12 , alignItems : "center" } ,
  erreur : { color : "red" , textAlign : "center" } });
