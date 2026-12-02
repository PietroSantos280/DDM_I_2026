
import { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase/firebase';
import estilos from './estilo';

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  async function cadastrar() {
    if (!nome || !email || !senha || !confirmarSenha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não são iguais.');
      return;
    }

    try {
      const usuarioCriado =
        await createUserWithEmailAndPassword(auth, email, senha);

      await setDoc(
        doc(db, 'usuarios', usuarioCriado.user.uid),
        {
          nome: nome,
          email: email,
        }
      );

      Alert.alert('Sucesso', 'Sua conta foi criada!');
      navigation.replace('Home');

    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Erro', 'Este e-mail já está cadastrado.');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Erro', 'Digite um e-mail válido.');
      } else if (error.code === 'auth/weak-password') {
        Alert.alert('Erro', 'A senha precisa ter pelo menos 6 caracteres.');
      } else {
        Alert.alert('Erro', 'Não foi possível realizar o cadastro.');
      }
    }
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.logo}>
        <Text style={estilos.logoIcone}>ア</Text>
      </View>

      <Text style={estilos.marca}>ANIMEVERSE</Text>

      <Text style={estilos.titulo}>Crie sua conta</Text>

      <Text style={estilos.subtitulo}>
        Faça parte de uma comunidade apaixonada por animes.
      </Text>

      <Text style={estilos.label}>NOME</Text>
      <TextInput
        placeholder="Seu nome"
        placeholderTextColor="#777"
        style={estilos.input}
        value={nome}
        onChangeText={setNome}
      />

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
        placeholder="Crie uma senha"
        placeholderTextColor="#777"
        style={estilos.input}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Text style={estilos.label}>CONFIRMAR SENHA</Text>
      <TextInput
        placeholder="Digite novamente"
        placeholderTextColor="#777"
        style={estilos.input}
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
        secureTextEntry
      />

      <TouchableOpacity
        style={estilos.botao}
        onPress={cadastrar}
      >
        <Text style={estilos.textoBotao}>CRIAR MINHA CONTA</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={estilos.voltar}>
          Já possui uma conta? Entrar
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
