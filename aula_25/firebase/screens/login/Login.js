
import { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase/firebase';
import estilos from './estilo';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  async function fazerLogin() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigation.replace('Home');
    } catch (error) {
      if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/user-not-found' ||
        error.code === 'auth/wrong-password'
      ) {
        Alert.alert('Erro', 'E-mail ou senha incorretos.');
      } else {
        Alert.alert('Erro', 'Não foi possível realizar o login.');
      }
    }
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={estilos.conteudo}>
        <View style={estilos.logo}>
          <Text style={estilos.logoIcone}>ア</Text>
        </View>

        <Text style={estilos.marca}>ANIMEVERSE</Text>

        <Text style={estilos.titulo}>
          Bem-vindo de volta!
        </Text>

        <Text style={estilos.subtitulo}>
          Entre e continue explorando seu universo de animes.
        </Text>

        <Text style={estilos.label}>E-MAIL</Text>

        <TextInput
          placeholder="seuemail@email.com"
          placeholderTextColor="#777"
          style={estilos.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={estilos.label}>SENHA</Text>

        <TextInput
          placeholder="Digite sua senha"
          placeholderTextColor="#777"
          secureTextEntry
          style={estilos.input}
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity
          style={estilos.botao}
          onPress={fazerLogin}
        >
          <Text style={estilos.textoBotao}>ENTRAR NO ANIMEVERSE</Text>
        </TouchableOpacity>

        <View style={estilos.rodape}>
          <Text style={estilos.rodapeTexto}>
            Ainda não possui uma conta?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Cadastro')}
          >
            <Text style={estilos.link}> Criar conta</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
