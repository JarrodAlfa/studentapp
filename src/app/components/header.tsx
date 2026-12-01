import { StyleSheet, Text, View } from "react-native";

type headerProps = {
    Greeting: string;
    FormattedDate: string;
}

export default function Header({Greeting, FormattedDate}: headerProps) {
  return (
    <View style={styles.container}>
      <View>            
        <Text style={styles.greeting}>{Greeting}</Text>
        <Text style={styles.date}>
            {FormattedDate.charAt(0).toUpperCase() + 
            FormattedDate.slice(1)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 26,
  },

  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#202B3C',
    letterSpacing: -0.5,
  },

  date: {
    fontSize: 14,
    color: '#8993A4',
    marginTop: 5,
  }
});
