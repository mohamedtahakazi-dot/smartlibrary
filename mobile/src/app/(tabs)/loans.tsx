import { useFocusEffect } from "expo-router";
import { useCallback , useState } from "react";
import { ActivityIndicator , ScrollView , StyleSheet , Text , View } from "react-native";
import BoutonPrincipal from "../../components/BoutonPrincipal";
import CarteEmprunt from "../../components/CarteEmprunt";
import { getEmprunts , retournerEmprunt } from "../../services/api";
import { Emprunt } from "../../types/types";

export default function Emprunts() {
  const [loans , setEmprunts] = useState<Emprunt[]>([]);
  const [chargement , setChargement] = useState(true);
  const [erreur , setErreur] = useState("");

  async function charger() {
    setChargement(true);
    setErreur("");
    try {
    const data = await getEmprunts();
    setEmprunts(data);
    setChargement(false); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur");
    setChargement(false); } }

  useFocusEffect(useCallback(() => {
    charger(); } , []));

  async function retourner(id : number) {
    try {
    await retournerEmprunt(id);
    charger(); } catch (e) {
    setErreur(e instanceof Error ? e.message : "Erreur"); } }

  const actifs = loans.filter((emprunt) => emprunt.dateRetour === null);
  const historique = loans.filter((emprunt) => emprunt.dateRetour !== null);

  return (
  <ScrollView style={styles.page} contentContainerStyle={styles.contenu}>
    <Text style={styles.titre}>Mes loans</Text>
    <View style={styles.resume}>
    <View style={styles.resumePartie}><Text style={styles.nombre}>{actifs.length}</Text><Text>actifs</Text></View>
    <View style={styles.resumePartie}><Text style={styles.nombre}>{historique.length}</Text><Text>retournés</Text></View>
    </View>
    {chargement ? <ActivityIndicator size="large" /> : erreur !== "" ? <View style={styles.centre}><Text style={styles.erreur}>{erreur}</Text><BoutonPrincipal titre="Réessayer" onPress={charger} /></View> : <View style={styles.zone}>
    <Text style={styles.section}>Actifs ●</Text>
    {actifs.length === 0 ? <Text style={styles.texte}>Aucun emprunt actif</Text> : actifs.map((emprunt) => <CarteEmprunt key={emprunt.id} emprunt={emprunt} onRetourner={() => retourner(emprunt.id)} />)}
    <Text style={styles.section}>Historique</Text>
    {historique.length === 0 ? <Text style={styles.texte}>Aucun retour</Text> : historique.map((emprunt) => <CarteEmprunt key={emprunt.id} emprunt={emprunt} />)}
    </View>}
  </ScrollView> ) }

const styles = StyleSheet.create({
  page : { flex : 1 , backgroundColor : "#f6f7fc" } ,
  contenu : { padding : 16 , gap : 16 } ,
  titre : { fontSize : 32 , fontWeight : "bold" , color : "#17204a" } ,
  resume : { flexDirection : "row" , backgroundColor : "#e6e4ff" , borderRadius : 18 , padding : 18 } ,
  resumePartie : { flex : 1 , alignItems : "center" } ,
  nombre : { fontSize : 30 , fontWeight : "bold" , color : "#2f3fd0" } ,
  zone : { gap : 12 } ,
  section : { fontSize : 20 , fontWeight : "bold" , color : "#17204a" , marginTop : 6 } ,
  texte : { color : "#555555" } ,
  centre : { gap : 12 , alignItems : "center" } ,
  erreur : { color : "red" , textAlign : "center" } });
