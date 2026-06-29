import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function BoxScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Box ID: {id}</Text>
    </View>
  );
}