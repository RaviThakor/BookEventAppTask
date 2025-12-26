import React, { useState } from "react";
import { Alert, Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useDispatch } from "react-redux";

import CInput from "../../components/CInput";
import CPasswordInput from "../../components/CPasswordInput";
import CButton from "../../components/CButton";
import SocialButton from "../../components/SocialButton";
import apiService from "../../services/apiHelper";
import { validateEmail, validatePassword } from "../../utils/commonFunctions";
import { setUser } from "../../reduxstore/slices/userSlice";


const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const onLoginAction = () => {
    setIsLoading(true);
    if (!validateEmail(email)) {
      Alert.alert('Invalid Email!');
    } else if (!validatePassword(password)) {
      Alert.alert('Password is too short.');
    } else {
      const credsDetails = {
        email, password,
      }      

      apiService.post('login', credsDetails)
      .then(res => {
        if (res.success) {
          dispatch(setUser(res.data.user));
        } else {
          Alert.alert(res.message);
        }
      })
      .catch(err => console.log('errr : ', err, err.message))
      .finally(() => {
            setIsLoading(false);
      })
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.plieImageContainer}>
        <Text style={styles.plieTitle}>Pliē</Text>
        <Feather name="image" size={50} />
      </View>
      <View style={styles.subContainer}>
        <View style={styles.fieldsContainer}>
          <CInput
            title="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="email@example.com"
            customStyle={{ paddingTop: 10 }}
          />
          <CPasswordInput
            value={password}
            onChangeText={setPassword}
            title="Password"
            placeholder="Password"
            customStyle={{ paddingTop: 10 }}
          />
          <View style={styles.forgotPassContainer}>
            <TouchableOpacity style={{paddingTop: 5}} activeOpacity={0.7}>
              <Text>Forgot Password?</Text>
            </TouchableOpacity>
            <CButton loading={isLoading} disabled={isLoading || !email || !password} onPress={onLoginAction} customStyle={{ marginTop: 20 }} label="Sign in" />
            <View style={styles.signupLabelStyle}>
              <Text>Not a member?</Text>
              <Text style={styles.signUpHereText}>Sign Up Here</Text>
            </View>
          </View>
        </View>
        <View style={styles.signInWithOtherStyle}>
          <View style={styles.lineThroughStyle} />
          <Text style={styles.signInWithOtherText}>or Sign in with:</Text>
          <View style={styles.lineThroughStyle} />
        </View>
        <View style={styles.socialButtonsContainer}>
          <SocialButton customStyle={{marginHorizontal: 5}}>
            <AntDesign name="google" size={30} />
          </SocialButton>
          <SocialButton customStyle={{marginHorizontal: 5}}>
            <AntDesign name="apple1" size={30} />
          </SocialButton>
          <SocialButton customStyle={{marginHorizontal: 5}}>
            <AntDesign name="facebook-square" size={30} color={'#1877F2'} />
          </SocialButton>
        </View>
        <View style={styles.asGuestText}>
          <Text>Enter as Guest</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  plieImageContainer: {
    backgroundColor: '#AAAAAA',
    height: Dimensions.get('screen').height / 2.6,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  plieTitle: {
    fontSize: 60,
  },
  fieldsContainer: {
    width: '100%',
  },
  subContainer: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 40,
    
  },
  forgotPassContainer: {
    alignItems: 'flex-end',
  },
  signupLabelStyle: {
    flexDirection: 'row',
    paddingTop: 10,
  },
  signUpHereText: {
    textDecorationLine: 'underline',
    paddingLeft: 5,
  },
  signInWithOtherStyle: {
    marginBottom: 20,
    marginTop: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  lineThroughStyle: {
    borderWidth: 0.5,
    flex: 1,
  },
  signInWithOtherText: {
    paddingHorizontal: 5,
    paddingBottom: 2,
  },
  asGuestText: {
    paddingVertical: 10,
    alignItems: 'flex-end',
    width: '100%',
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    marginVertical: 20,
  },
});

export default LoginScreen;
