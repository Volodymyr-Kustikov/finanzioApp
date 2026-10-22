
import React from 'react'
import { View, Text, StyleSheet, Image, Button, Alert, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: '938086691893-bfdbnofdc5j1djaumksul4kdel2h7v12.apps.googleusercontent.com',
});

const LoginOrSignIn = () => {


  return (

      <View style={styles.LoginOrSignIn}>
        
          <TouchableOpacity 
            style={styles.buttonLogin} 
            onPress={()=> router.push('/Login')}
          >
            <Text style={styles.buttonTextLeft}>
              Login
            </Text>
          </TouchableOpacity>


        <TouchableOpacity style={styles.buttonSignIn} onPress={() => router.push('/SignIn')}>
          <Text style={styles.buttonTextRight}>
            Sign In
          </Text>
        </TouchableOpacity>
      </View>
  )
}

const styles = StyleSheet.create({
  LoginOrSignIn:{
    borderRadius:20,
    borderWidth: 2,  
    borderColor: '#007AFF',
    color:"red",
    flexDirection:'row',
    fontFamily: 'Poppins-Light',
    overflow: 'hidden',
    alignSelf: 'center',
    width: '80%'
  },

  buttonLogin: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#4C96E0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonSignIn: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FA5A5A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonTextLeft:{
    color: '#EBF3FC',
    fontFamily:'Poppins-Medium',

  },
    buttonTextRight:{
    color: '#EBF3FC',
    fontFamily:'Poppins-Medium',
  }
})

export default LoginOrSignIn