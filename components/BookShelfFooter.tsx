import { StyleSheet, Text, View } from 'react-native';

export default function BookShelfFooter() {
  return (
    <View style={styles.container}>
      <Text style={styles.footerText}>Tous droits réservés – BookShelf, 2024</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#333333', // Fond sombre pour le contraste
    padding: 15,
    marginBottom: 10, // Aérer le bas
  },
  footerText: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
  },
});