import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BookShelfFooter from '../../components/BookShelfFooter';
import BookShelfHeader from '../../components/BookShelfHeader';

export default function WelcomeScreen() {
  return (
    <View style={styles.mainApp}>
      <BookShelfHeader />
      
      <ScrollView style={styles.screenContainer} indicatorStyle="black">
        <Text style={styles.title}>Bienvenue sur BookShelf</Text>
        <Text style={styles.description}>
          Découvrez une nouvelle façon de gérer votre bibliothèque numérique. 
          BookShelf vous permet de classer vos livres, de suivre vos lectures 
          et de découvrir de nouveaux auteurs dans une interface élégante.
          {"\n\n"}
          Découvrez une nouvelle façon de gérer votre bibliothèque numérique. BookShelf vous permet de classer vos livres, de suivre vos lectures et de découvrir de nouveaux auteurs dans une interface élégante.
{"\n\n"}
Notre mission est de transformer votre expérience de lecture en vous offrant des outils d'organisation puissants. Grâce à notre système de tags personnalisés, vous pouvez trier vos ouvrages par genre, par année de publication ou même par humeur. Imaginez avoir accès à toute votre collection, où que vous soyez, avec des statistiques détaillées sur votre progression annuelle.
{"\n\n"}
Découvrez une nouvelle façon de gérer votre bibliothèque numérique. BookShelf vous permet de classer vos livres, de suivre vos lectures et de découvrir de nouveaux auteurs dans une interface élégante.

Notre mission est de transformer votre expérience de lecture en vous offrant des outils d'organisation puissants. Grâce à notre système de tags personnalisés, vous pouvez trier vos ouvrages par genre, par année de publication ou même par humeur. Imaginez avoir accès à toute votre collection, où que vous soyez, avec des statistiques détaillées sur votre progression annuelle.
        </Text>
      </ScrollView>

      <BookShelfFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  mainApp: {
    flex: 1,
    backgroundColor: '#EDEFEE', 
  },
  screenContainer: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#333333',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    fontSize: 18,
    color: '#333333',
    lineHeight: 26,
  },
});