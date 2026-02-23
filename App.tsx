import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {

  const [name, setName] = useState<string>("no one");
  
  const [todoList, setToDoList] = useState([
    {id: 1, title:"Learn React Native"},
    {id: 2, title:"Learn React JS"},
    {id: 3, title:"abcxyz"}
  ])

  

  return (
    <View style={styles.container}>
      <View>
        <TextInput 
        onChangeText={n => setName(n)}
        value={name}
        autoCapitalize='none' 
        autoCorrect={false}
        // keyboardType='default'
        // maxLength = {6}
        multiline={true}
        style={{
          borderColor: "black",
          borderWidth: 1,
          padding: 10,
          }}/>
          <Text style={styles.text}>I'm {name}</Text>
      </View>

      <Button 
      title='Add new'
      onPress={() => alert("Press me")}
      />

      <ScrollView style={{marginTop:20, borderColor: "red", borderWidth:1}}>
        {todoList.map(todo => {
          return (
            <Text key={todo.id} style={styles.todo}>{todo.title}</Text>
          )
        })}
      </ScrollView>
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
    marginTop: 50
  },
  todo: {
    fontSize:30,
    backgroundColor:"gray",
    marginBottom:20,
    padding: 15,
  }
});
