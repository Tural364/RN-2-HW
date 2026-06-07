import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import Likes from './components/Likes';
import Counter from './components/Counter';
import ToggleText from './components/ToggleText';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.tasks}>Task 1</Text>
      <Header title={"Наша команда"}/>
      <ProfileCard avatar={"https://media.tenor.com/ueieoXbgrMsAAAAe/kevinhart-kevin-hart-meme.png"} name={"Tural"} role={"FullStack"}/>
      <ProfileCard avatar={"https://media.tenor.com/b2h8xe3GQQwAAAAM/kevin-hart-thinking.gif"} name={"Revan"} role={"FullStack"}/>
      <ProfileCard avatar={"https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2234200789.jpg?c=original&q=w_860,c_fill"} name={"Ronaldo"} role={"Football"}/>
      <ProfileCard avatar={"https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png"} name={"LeBron James"} role={"Basketball"}/>
      <ProfileCard avatar={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMdM9MEQ0ExL1PmInT3U5I8v63YXBEdoIT0Q&s"} name={"ChatGPT"} role={"AI"}/>
      <StatusBar style="auto" />
      <Text style={styles.tasks}>Task 2</Text>
      <Likes/>
      <Counter/>
      <ToggleText/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  tasks:{
    backgroundColor: "#000",
    color: "#fff",
    borderRadius: 5,
    fontSize: 15,
    padding: 2,
    marginBottom: 4,
  }
});
