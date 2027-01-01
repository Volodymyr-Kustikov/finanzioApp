//@ts-nocheck
import { useFonts } from 'expo-font';
import { MotiText } from 'moti';
import { Image, StyleSheet, View, Text} from 'react-native';
import { Redirect } from 'expo-router';

import LoginOrSignIn from './loginOrSignIn';


const index = () => {
  return <Redirect href="/(tabs)/Camera" />; 
  const [fontsLoaded] = useFonts({
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Light': require('../assets/fonts/Poppins-Light.ttf'),
    'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
    'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
  });
  
  return (
        <View style={styles.container}>

          <View style={styles.logoName}>
            <Text>
              Finanzio
            </Text>
          </View>

          <Image style={styles.startPageimage} source={require('../assets/images/bill.png')}/>

          <View style={styles.LoginOrSignIn}>
          <LoginOrSignIn />
        </View>
      </View>

  )
}

export default index;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#E5EFF8',
    flex:1,
    padding:0,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },

logoName: {
  justifyContent: 'center',
  marginBottom:20,

},
  startPageimage: {
    height:200,
    width: 200,
    marginBottom:40,
    marginLeft: 60
  }
})


