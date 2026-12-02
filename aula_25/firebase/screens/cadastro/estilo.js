
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D18',
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
    paddingVertical: 35,
  },
  logo: {
    width: 65,
    height: 65,
    backgroundColor: '#7928CA',
    borderRadius: 19,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoIcone: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  marca: {
    color: '#B98AFF',
    textAlign: 'center',
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 25,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#9993A7',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 28,
    fontSize: 13,
    lineHeight: 20,
  },
  label: {
    color: '#C6B8D8',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1D1828',
    borderColor: '#352B47',
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    color: '#FFFFFF',
    marginBottom: 17,
  },
  botao: {
    backgroundColor: '#8B45D6',
    borderRadius: 12,
    padding: 17,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  voltar: {
    textAlign: 'center',
    color: '#B98AFF',
    marginTop: 25,
    fontSize: 13,
  },
});
