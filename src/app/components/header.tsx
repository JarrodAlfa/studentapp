import { StyleSheet, Text, View } from "react-native";

type headerProps = {
    Greeting: string;
    FormattedDate: string;
}

export default function Header({Greeting, FormattedDate}: headerProps) {
  return (
    <View style={styles.container}>
      <View>            
        <Text>{Greeting}</Text>
        <Text>
            {FormattedDate.charAt(0).toUpperCase() + 
            FormattedDate.slice(1)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
