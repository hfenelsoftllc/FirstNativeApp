import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet,Platform, View, Dimensions, Button, Text } from 'react-native';
import {scale, verticalScale, moderateScale} from 'react-native-size-matters';
import { useState } from 'react';

export default function App() {

  const onButtonPress = () => Alert.alert("Button Pressed")
  
  // DImensions
  // console.log(Dimensions.get('screen'));
  
  // const PHONE_HEIGHT = Dimensions.get('screen').height;
  // const PHONE_WIDTH = Dimensions.get('screen').width;

const [state, setState] = useState(20);

const IncreaseValue = () => setState(prevState => prevState + 1);
const DecreaseValue = () => setState(prevState => prevState - 1);



  return (      
    <View style={{
        backgroundColor: 'white',
        flex: 1,        
      }}
      >  
     
      <View
        style={{
          width: scale(300),
          height: verticalScale(600),
          backgroundColor: 'tomato',
      }} 
      />

      <Button title="Increase" 
      onPress={IncreaseValue} />
      <Text style={{
        fontSize: 20,
        color: 'black',
        textAlign: 'center',
        margin: 10,
      }}> {state}</Text>
      <Button title="Decrease"
      onPress={DecreaseValue} />   
    </View>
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
