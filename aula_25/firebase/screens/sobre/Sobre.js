
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView
} from 'react-native';

import estilos from './estilo';

export default function Sobre({ navigation }) {
  return (
    <ScrollView style={estilos.container}>
      <View style={estilos.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={estilos.voltar}>‹ Voltar</Text>
        </TouchableOpacity>
      </View>

      <View style={estilos.topo}>
        <View style={estilos.logo}>
          <Text style={estilos.logoTexto}>ア</Text>
        </View>

        <Text style={estilos.marca}>ANIMEVERSE</Text>

        <Text style={estilos.titulo}>
          Seu universo de animes.
        </Text>

        <Text style={estilos.subtitulo}>
          Um espaço criado para quem ama histórias,
          personagens e aventuras japonesas.
        </Text>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.cardTitulo}>
          🎌 Sobre o projeto
        </Text>

        <Text style={estilos.descricao}>
          O AnimeVerse é um aplicativo desenvolvido para
          reunir fãs de animes em uma experiência moderna
          e intuitiva.
        </Text>

        <Text style={estilos.descricao}>
          A plataforma permite criar contas, acessar
          perfis pessoais e explorar um catálogo de
          animes populares.
        </Text>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.cardTitulo}>
          💻 Tecnologias utilizadas
        </Text>

        <View style={estilos.tecnologia}>
          <Text style={estilos.tecnologiaNome}>React Native</Text>
          <Text style={estilos.tecnologiaDescricao}>
            Desenvolvimento da interface mobile.
          </Text>
        </View>

        <View style={estilos.tecnologia}>
          <Text style={estilos.tecnologiaNome}>Expo</Text>
          <Text style={estilos.tecnologiaDescricao}>
            Ambiente de desenvolvimento do aplicativo.
          </Text>
        </View>

        <View style={estilos.tecnologia}>
          <Text style={estilos.tecnologiaNome}>Firebase</Text>
          <Text style={estilos.tecnologiaDescricao}>
            Autenticação e armazenamento de dados.
          </Text>
        </View>
      </View>

      <View style={estilos.versaoCard}>
        <Text style={estilos.versao}>
          ANIMEVERSE • VERSÃO 1.0.0
        </Text>

        <Text style={estilos.creditos}>
          Desenvolvido com dedicação para os fãs de animes.
        </Text>
      </View>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => navigation.goBack()}
      >
        <Text style={estilos.botaoTexto}>
          VOLTAR AO APLICATIVO
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
