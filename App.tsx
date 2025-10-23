import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, Image, Button, SafeAreaView, Pressable, TouchableOpacity, ScrollView, Platform } from 'react-native';

export default function App() {

  const onButtonPress = () => Alert.alert("Button Pressed")

  return (
    <SafeAreaView style={styles.container}>

      <Pressable onPress={onButtonPress}>
        <Image
        source={require("./assets/fenel.jpg")} 
        style={styles.image1} 
        blurRadius={5}/>
      </Pressable>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: 20,
          paddingHorizontal: 20,
          backgroundColor: "#d1e7dd"
        }}
      >            
      <Text style={styles.Formatting}>Hello, {Platform.OS==="android" ? "Your are watching Android Programming" : "You are watching IOS Programming"} Fun, </Text>
      <Text style={styles.Formatting}>Hello, World</Text>
      <Text style={styles.Formatting}>Hello, World</Text>
      <Text style={styles.Formatting}>Hello, World</Text>
      <Text style={styles.Formatting}>Hello, World</Text>
      <Text style={styles.Formatting}>Hello, World</Text>
      <StatusBar style="auto" />
          
      </ScrollView>
      <Text style={{
        color: "red",
        textDecorationLine: "underline",
      }}
      onPress={()=> Alert.alert("Text Pressed!")}>This is my lazy training for later interview</Text> 
      <TouchableOpacity onPress = {onButtonPress}>
          <Image
        source={{uri: "https://picsum.photos/200/300"}} 
        style={styles.image2} 
        blurRadius={10}/>
        </TouchableOpacity>

        <Button
        title="Press on me"
        onPress={onButtonPress} />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.OS === "ios" ? '#fff' : 'aqua',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image1:{width: 128, height: 128, marginBottom: 20},
  image2:{width: 64, height: 64, marginBottom: 20},
  Formatting:{
    textAlign: 'center',
    fontSize: 25,
    fontWeight: 'bold',
    color: "#1b241f",
  },
});
