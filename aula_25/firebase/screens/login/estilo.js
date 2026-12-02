
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D18',
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 28,
  },
  logo: {
    width: 75,
    height: 75,
    backgroundColor: '#7928CA',
    borderRadius: 22,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  logoIcone: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
  },
  marca: {
    color: '#B98AFF',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 5,
    marginBottom: 35,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitulo: {
    color: '#9993A7',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 35,
  },
  label: {
    color: '#C6B8D8',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 9,
  },
  input: {
    backgroundColor: '#1D1828',
    borderWidth: 1,
    borderColor: '#352B47',
    borderRadius: 13,
    padding: 16,
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 22,
  },
  botao: {
    backgroundColor: '#8B45D6',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    flexWrap: 'wrap',
  },
  rodapeTexto: {
    color: '#9993A7',
    fontSize: 13,
  },
  link: {
    color: '#B98AFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
