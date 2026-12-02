
import { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView
} from 'react-native';

import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase/firebase';
import estilos from './estilo';

export default function Editar({ navigation }) {
  const [nome, setNome] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarDados() {
      try {
        const usuarioAtual = auth.currentUser;

        if (usuarioAtual) {
          const docRef = doc(db, 'usuarios', usuarioAtual.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setNome(docSnap.data().nome || '');
          }
        }
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
  }, []);

  async function atualizarDados() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Digite seu nome.');
      return;
    }

    try {
      const usuarioAtual = auth.currentUser;

      if (!usuarioAtual) return;

      const docRef = doc(db, 'usuarios', usuarioAtual.uid);

      await updateDoc(docRef, {
        nome: nome.trim(),
      });

      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
      navigation.goBack();

    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar os dados.');
    }
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={estilos.voltar}>‹ Voltar</Text>
      </TouchableOpacity>

      <View style={estilos.icone}>
        <Text style={estilos.iconeTexto}>✎</Text>
      </View>

      <Text style={estilos.titulo}>Editar perfil</Text>

      <Text style={estilos.subtitulo}>
        Atualize suas informações pessoais.
      </Text>

      <View style={estilos.card}>
        <Text style={estilos.label}>SEU NOME</Text>

        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#777"
          style={estilos.input}
          value={nome}
          onChangeText={setNome}
        />

        <Text style={estilos.label}>E-MAIL</Text>

        <TextInput
          style={[estilos.input, estilos.inputDesativado]}
          value={auth.currentUser?.email || ''}
          editable={false}
        />

        <Text style={estilos.aviso}>
          O e-mail não pode ser alterado nesta tela.
        </Text>
      </View>

      <TouchableOpacity
        style={[
          estilos.botao,
          loading && estilos.botaoDesativado
        ]}
        onPress={atualizarDados}
        disabled={loading}
      >
        <Text style={estilos.botaoTexto}>
          {loading ? 'CARREGANDO...' : 'SALVAR ALTERAÇÕES'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={estilos.cancelar}>Cancelar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
