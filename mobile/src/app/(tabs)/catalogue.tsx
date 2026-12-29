import { useFocusEffect , useRouter } from "expo-router";
import { useCallback , useState } from "react";
import { ActivityIndicator , FlatList , Pressable , ScrollView , StyleSheet , Text , View } from "react-native";
import BoutonPrincipal from "../../components/BoutonPrincipal";
import CarteLivre from "../../components/CarteLivre";
import ChampTexte from "../../components/ChampTexte";
import { getLivres } from "../../services/api";
import { Livre } from "../../types/types";
import { categoriesDesLivres , filtrerLivres } from "../../utils/regles";

export default function Catalogue() {
  const router = useRouter();
  const [books , setLivres] = useState<Livre[]>([]);
  const [recherche , setRecherche] = useState("");
  const [categorie , setCategorie] = useState("Toutes");
  const [disponibilite , setDisponibilite] = useState("Tous");
  const [chargement , setChargement] = useState(true);
  const [erreur , setErreur] = useState("");
  const disponibilites = ["Tous" , "Disponibles" , "Indisponibles"];

  async function chargerLivres() {
    setChargement(true);
    setErreur("");
    try {
    const data = await getLivres();
    setLivres(data);
    setChargement(false); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur");
    setChargement(false); } }

  useFocusEffect(useCallback(() => {
    chargerLivres(); } , []));

  function ouvrirDetail(livre : Livre) {
    router.push({ pathname : "/livre/[id]" , params : { id : livre.id } }); }

  const categories = categoriesDesLivres(books);
  const booksFiltres = filtrerLivres(books , recherche , categorie , disponibilite);

  return (
  <View style={styles.container}>
    <Text style={styles.titre}>Catalogue</Text>
    <Text style={styles.compte}>{booksFiltres.length} livre(s)</Text>
    <ChampTexte label="" valeur={recherche} onChangeText={setRecherche} placeholder="🔎 Titre ou auteur" />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.zoneFiltres} contentContainerStyle={styles.ligneFiltres}>
    {categories.map((categorieItem) => (
    <Pressable key={categorieItem} style={[styles.filtre , categorie === categorieItem ? styles.filtreActif : null]} onPress={() => setCategorie(categorieItem)}>
    <Text style={categorie === categorieItem ? styles.filtreTexteActif : styles.filtreTexte}>{categorieItem}</Text>
    </Pressable> ))}
    </ScrollView>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.zoneFiltres} contentContainerStyle={styles.ligneFiltres}>
    {disponibilites.map((item) => (
    <Pressable key={item} style={[styles.filtre , disponibilite === item ? styles.filtreActif : null]} onPress={() => setDisponibilite(item)}>
    <Text style={disponibilite === item ? styles.filtreTexteActif : styles.filtreTexte}>{item}</Text>
    </Pressable> ))}
    </ScrollView>
    <BoutonPrincipal titre="+ Ajouter un livre" onPress={() => router.push("/formulaire")} />
    {chargement ? (
    <ActivityIndicator size="large" />
    ) : erreur !== "" ? (
    <View style={styles.centre}>
    <Text style={styles.erreur}>{erreur}</Text>
    <BoutonPrincipal titre="Réessayer" onPress={chargerLivres} />
    </View>
    ) : (
    <FlatList data={booksFiltres} numColumns={2} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => <CarteLivre livre={item} onPress={() => ouvrirDetail(item)} />} columnWrapperStyle={styles.colonnes} contentContainerStyle={styles.liste} ListEmptyComponent={<Text style={styles.texteCentre}>Aucun livre trouvé</Text>} /> )}
  </View> ) }

const styles = StyleSheet.create({
  container : { flex : 1 , padding : 16 , gap : 12 , backgroundColor : "#f6f7fc" } ,
  titre : { fontSize : 32 , fontWeight : "bold" , color : "#17204a" } ,
  compte : { color : "#555555" } ,
  zoneFiltres : { flexGrow : 0 } ,
  ligneFiltres : { gap : 8 , paddingVertical : 4 , alignItems : "center" } ,
  filtre : { minHeight : 38 , justifyContent : "center" , alignItems : "center" , paddingHorizontal : 14 , paddingVertical : 8 , borderWidth : 1 , borderColor : "#d5d9e8" , borderRadius : 20 , backgroundColor : "white" } ,
  filtreActif : { backgroundColor : "#2f3fd0" , borderColor : "#2f3fd0" } ,
  filtreTexte : { color : "#17204a" , fontSize : 14 } ,
  filtreTexteActif : { color : "white" , fontSize : 14 , fontWeight : "bold" } ,
  colonnes : { gap : 12 } ,
  liste : { gap : 12 , paddingBottom : 20 } ,
  centre : { gap : 12 , alignItems : "center" } ,
  erreur : { color : "red" , textAlign : "center" } ,
  texteCentre : { textAlign : "center" } });
