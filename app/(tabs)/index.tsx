import { StyleSheet, Text } from "react-native";

export default function HomeScreen() {
  return <Text style={s.title}>pagina index</Text>;
}

const s = StyleSheet.create({
  title: {
    fontSize: 32,
  },
});
