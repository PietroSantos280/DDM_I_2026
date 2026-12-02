
import { useState, useEffect } from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase/firebase';
import estilos from './estilo';

export default function Perfil({ navigation }) {
  const [dadosUsuario, setDadosUsuario] = useState({
    nome: '',
    email: ''
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscarPerfil() {
      try {
        const usuarioAtual = auth.currentUser;

        if (usuarioAtual) {
          const docRef = doc(db, 'usuarios', usuarioAtual.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setDadosUsuario({
              nome: docSnap.data().nome || 'Usuário',
              email: usuarioAtual.email,
            });
          } else {
            setDadosUsuario({
              nome: 'Usuário',
              email: usuarioAtual.email,
            });
          }
        }
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar o perfil.');
      } finally {
        setLoading(false);
      }
    }

    buscarPerfil();
  }, []);

  return (
    <ScrollView style={estilos.container}>
      <View style={estilos.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={estilos.voltar}>‹ Voltar</Text>
        </TouchableOpacity>

        <Text style={estilos.headerTitulo}>MEU PERFIL</Text>
      </View>

      <View style={estilos.perfilTopo}>
        <View style={estilos.avatar}>
          <Text style={estilos.avatarTexto}>👤</Text>
        </View>

        <Text style={estilos.nome}>
          {loading ? 'Carregando...' : dadosUsuario.nome}
        </Text>

        <Text style={estilos.subtitulo}>
          Membro da comunidade AnimeVerse
        </Text>

        <View style={estilos.badge}>
          <Text style={estilos.badgeTexto}>
            ✦ FÃ DE ANIMES
          </Text>
        </View>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.cardTitulo}>Informações pessoais</Text>

        <Text style={estilos.rotulo}>NOME COMPLETO</Text>
        <Text style={estilos.valor}>
          {loading ? 'Carregando...' : dadosUsuario.nome}
        </Text>

        <View style={estilos.divisor} />

        <Text style={estilos.rotulo}>E-MAIL</Text>
        <Text style={estilos.valor}>
          {dadosUsuario.email}
        </Text>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.cardTitulo}>Minha experiência</Text>

        <Text style={estilos.experiencia}>
          🎌 Seu universo de animes começa aqui!
        </Text>

        <Text style={estilos.descricao}>
          Explore novos títulos, descubra histórias
          incríveis e acompanhe seus animes favoritos.
        </Text>
      </View>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.navigate('Editar')}
      >
        <Text style={estilos.botaoTexto}>✎  EDITAR MEU PERFIL</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
