import { Pressable , StyleSheet , Text , View } from "react-native";
import { Emprunt } from "../types/types";

export default function CarteEmprunt({ emprunt , onRetourner } : { emprunt : Emprunt , onRetourner ?: () => void }) {
  return (
  <View style={styles.carte}>
    <View style={styles.couverture}>
    <Text style={styles.couvertureTexte}>{emprunt.titreLivre}</Text>
    </View>
    <View style={styles.infos}>
    <Text style={styles.titre}>{emprunt.titreLivre}</Text>
    <Text style={styles.texte}>👤 {emprunt.etudiant}</Text>
    <Text style={styles.texte}>📅 {emprunt.dateEmprunt}</Text>
    {emprunt.dateRetour !== null ? <Text style={styles.retour}>✓ retourné le {emprunt.dateRetour}</Text> : null}
    {onRetourner ? <Pressable style={styles.bouton} onPress={onRetourner}><Text style={styles.boutonTexte}>Retourner</Text></Pressable> : null}
    </View>
  </View> ) }

const styles = StyleSheet.create({
  carte : { flexDirection : "row" , gap : 12 , backgroundColor : "white" , borderRadius : 16 , padding : 12 , borderWidth : 1 , borderColor : "#e4e7f2" } ,
  couverture : { width : 72 , height : 96 , borderRadius : 10 , backgroundColor : "#123a6d" , justifyContent : "center" , alignItems : "center" , padding : 6 } ,
  couvertureTexte : { color : "white" , fontWeight : "bold" , textAlign : "center" , fontSize : 12 } ,
  infos : { flex : 1 , gap : 4 } ,
  titre : { fontSize : 16 , fontWeight : "bold" , color : "#17204a" } ,
  texte : { color : "#555555" } ,
  retour : { color : "#177245" , fontWeight : "bold" } ,
  bouton : { alignSelf : "flex-end" , backgroundColor : "#2f3fd0" , paddingHorizontal : 18 , paddingVertical : 9 , borderRadius : 10 } ,
  boutonTexte : { color : "white" , fontWeight : "bold" } });
