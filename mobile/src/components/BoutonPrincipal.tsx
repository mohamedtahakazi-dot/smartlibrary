import { Pressable , StyleSheet , Text } from "react-native";

export default function BoutonPrincipal({ titre , onPress } : { titre : string , onPress : () => void }) {
  return (
  <Pressable style={styles.bouton} onPress={onPress}>
    <Text style={styles.texte}>{titre}</Text>
  </Pressable> ) }

const styles = StyleSheet.create({
  bouton : { backgroundColor : "#2f3fd0" , paddingVertical : 14 , paddingHorizontal : 16 , borderRadius : 14 , alignItems : "center" } ,
  texte : { color : "white" , fontSize : 16 , fontWeight : "bold" } });
