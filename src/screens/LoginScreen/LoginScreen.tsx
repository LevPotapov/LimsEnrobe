import React from 'react';
import styles from './LoginScreen.module.scss';
import {View, ImageBackground} from 'react-native';
import {LoginForm} from '../../modules/auth';

const LoginScreen = () => {
  return (
    <ImageBackground
      source={require('./assets/logoITGA.jpg')}
      style={styles.backgroundImage}
      resizeMode="cover">
      <View style={styles.container}>
        <LoginForm />
      </View>
    </ImageBackground>
  );
};

export default LoginScreen;
