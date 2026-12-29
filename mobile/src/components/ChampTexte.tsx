import { StyleSheet , Text , TextInput , View } from "react-native";

export default function ChampTexte({ label , valeur , onChangeText , placeholder , keyboardType } : { label : string , valeur : string , onChangeText : (texte : string) => void , placeholder ?: string , keyboardType ?: "default" | "numeric" }) {
  return (
  <View style={styles.zone}>
    {label !== "" ? <Text style={styles.label}>{label}</Text> : null}
    <TextInput style={styles.champ} value={valeur} onChangeText={onChangeText} placeholder={placeholder} keyboardType={keyboardType} />
  </View> ) }

const styles = StyleSheet.create({
  zone : { gap : 6 } ,
  label : { fontSize : 15 , fontWeight : "bold" , color : "#17204a" } ,
  champ : { borderWidth : 1 , borderColor : "#d5d9e8" , borderRadius : 12 , paddingHorizontal : 14 , paddingVertical : 12 , backgroundColor : "white" , fontSize : 15 } });
