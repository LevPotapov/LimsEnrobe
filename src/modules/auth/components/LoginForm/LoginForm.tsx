import {useCursor} from '@levpotapov/react-native-windows-cursor';
import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {View, Text, TextInput, TouchableOpacity, Alert} from 'react-native';
import useAuth from '../../../../hooks/useAuth';
import styles from './LoginForm.module.scss';

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const {login, isLoading, error} = useAuth();
  const {setPointer, setDefault} = useCursor();
  const navigation = useNavigation();

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le trigramme et le mot de passe');
      return;
    }

    const result = await login({username: username.trim(), password});

    if (result.success) {
      navigation.navigate('ActivitySelection' as never);
    } else {
      Alert.alert(
        'Échec de la connexion',
        result.message || 'Identifiants invalides',
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.title}>🔬 LIMS Enrobé</Text>
        <Text style={styles.subtitle}>
          Laboratory Information Management System
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Trigramme</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Saisissez votre trigramme"
            autoCapitalize="characters"
            autoCorrect={false}
            editable={!isLoading}
            // @ts-ignore
            onSubmitEditing={() => passwordInput.focus()}
            returnKeyType="next"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            ref={input => {
              // @ts-ignore
              passwordInput = input;
            }}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Saisissez votre mot de passe"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
            onSubmitEditing={handleLogin}
            returnKeyType="go"
          />
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
          // @ts-ignore
          onMouseEnter={setPointer}
          onMouseLeave={setDefault}>
          <Text style={styles.buttonText}>
            {isLoading ? 'Connexion en cours...' : 'SE CONNECTER'}
          </Text>
        </TouchableOpacity>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>version 1.0.0</Text>
        </View>
      </View>
    </View>
  );
};

export default LoginForm;
