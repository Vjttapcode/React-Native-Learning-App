import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  //data type
  //string
  const [name, setName] = useState<string>("Dao Ngoc Duc");

  //number
  const [age, setAge] = useState<number>(22);

  //null, undefined, boolean
  const test = null;

  //object, array
  const [person, setPerson] = useState([6,9])

  

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.text}>I'm {name}</Text>
        <Text style={styles.text}>My age is: {JSON.stringify(person)}</Text>
      </View>
      <Text style={styles.text}>Hello 
        <Text style={styles.children}> React Native!</Text>
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

//css-in-js
//styled component
//react native khong ke thua css (con ke thua cha)
const styles = StyleSheet.create({
  children: {
    color:"red",
  },
  text: {
    fontSize: 30,
    color: "green"
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
    fontSize: 60,
    color: "red",
    paddingTop: 30,
    paddingHorizontal: 20,
  },
});
