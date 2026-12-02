
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert
} from 'react-native';

import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase';
import estilos from './estilo';

export default function Home({ navigation }) {

  async function sair() {
    try {
      await signOut(auth);
      navigation.replace('Login');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível sair.');
    }
  }

  return (
    <View style={estilos.container}>

      <Text style={estilos.logo}>ア</Text>

      <Text style={estilos.titulo}>AnimeVerse</Text>

      <Text style={estilos.subtitulo}>
        Bem-vindo ao seu espaço de animes!
      </Text>

      <View style={estilos.card}>
        <Text style={estilos.label}>USUÁRIO CONECTADO</Text>

        <Text style={estilos.email}>
          {auth.currentUser?.email}
        </Text>
      </View>

      <Text style={estilos.secao}>Menu principal</Text>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.navigate('Perfil')}
      >
        <Text style={estilos.botaoTexto}>Meu perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.navigate('Editar')}
      >
        <Text style={estilos.botaoTexto}>Editar informações</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.navigate('Sobre')}
      >
        <Text style={estilos.botaoTexto}>Sobre o aplicativo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botaoSair}
        onPress={sair}
      >
        <Text style={estilos.textoSair}>Sair da conta</Text>
      </TouchableOpacity>

      <Text style={estilos.rodape}>
        ANIMEVERSE © 2026
      </Text>

    </View>
  );
}
