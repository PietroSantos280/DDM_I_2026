
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D18',
  },
  conteudo: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 55,
  },
  voltar: {
    color: '#B98AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  icone: {
    width: 75,
    height: 75,
    borderRadius: 23,
    backgroundColor: '#39204F',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 45,
    marginBottom: 20,
  },
  iconeTexto: {
    color: '#D9B8FF',
    fontSize: 37,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#9993A7',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#1D1828',
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: '#30263E',
  },
  label: {
    color: '#C6B8D8',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.3,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#292236',
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#443654',
    padding: 15,
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 24,
  },
  inputDesativado: {
    color: '#8D8498',
    backgroundColor: '#211B2C',
  },
  aviso: {
    color: '#8D8498',
    fontSize: 10,
    marginTop: -17,
    marginBottom: 5,
  },
  botao: {
    backgroundColor: '#8B45D6',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 25,
  },
  botaoDesativado: {
    opacity: 0.5,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
  cancelar: {
    color: '#9993A7',
    textAlign: 'center',
    marginTop: 22,
    fontSize: 13,
  },
});
