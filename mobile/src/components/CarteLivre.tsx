import { Pressable , StyleSheet , Text , View } from "react-native";
import { Livre } from "../types/types";

function couleurCategorie(categorie : string) {
  if (categorie === "Mathématiques") {
    return "#6d28a8"; }
  if (categorie === "Histoire") {
    return "#9a5b13"; }
  if (categorie === "Littérature") {
    return "#0f766e"; }
  return "#123a6d"; }

export default function CarteLivre({ livre , onPress } : { livre : Livre , onPress : () => void }) {
  const disponible = livre.exemplairesDisponibles > 0;

  return (
  <Pressable style={styles.carte} onPress={onPress}>
    <View style={[styles.couverture , { backgroundColor : couleurCategorie(livre.categorie) }]}>
    <Text style={styles.couvertureTexte}>{livre.titre}</Text>
    </View>
    <Text style={styles.titre}>{livre.titre}</Text>
    <Text style={styles.auteur}>{livre.auteur}</Text>
    <Text style={styles.categorie}>{livre.categorie}</Text>
    <Text style={styles.disponibles}>{livre.exemplairesDisponibles}/{livre.exemplairesTotal} disponible</Text>
    <Text style={[styles.badge , disponible ? styles.badgeVert : styles.badgeRouge]}>{disponible ? "Disponible" : "Indisponible"}</Text>
  </Pressable> ) }

const styles = StyleSheet.create({
  carte : { flex : 1 , backgroundColor : "white" , borderRadius : 16 , padding : 10 , gap : 5 , borderWidth : 1 , borderColor : "#e4e7f2" } ,
  couverture : { height : 110 , borderRadius : 12 , justifyContent : "center" , alignItems : "center" , padding : 10 } ,
  couvertureTexte : { color : "white" , fontSize : 17 , fontWeight : "bold" , textAlign : "center" } ,
  titre : { fontSize : 16 , fontWeight : "bold" , color : "#17204a" } ,
  auteur : { color : "#555555" } ,
  categorie : { alignSelf : "flex-start" , backgroundColor : "#e3e9ff" , color : "#2f3fd0" , paddingHorizontal : 8 , paddingVertical : 3 , borderRadius : 8 , overflow : "hidden" } ,
  disponibles : { color : "#555555" } ,
  badge : { alignSelf : "flex-start" , paddingHorizontal : 10 , paddingVertical : 4 , borderRadius : 10 , overflow : "hidden" , fontWeight : "bold" } ,
  badgeVert : { backgroundColor : "#d9f5df" , color : "#177245" } ,
  badgeRouge : { backgroundColor : "#ffe0e0" , color : "#b42318" } });
