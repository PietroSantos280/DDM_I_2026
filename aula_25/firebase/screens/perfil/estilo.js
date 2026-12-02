
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100D18',
    paddingHorizontal: 22,
  },
  header: {
    marginTop: 55,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  voltar: {
    color: '#B98AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitulo: {
    color: '#FFFFFF',
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  perfilTopo: {
    alignItems: 'center',
    marginTop: 45,
    marginBottom: 30,
  },
  avatar: {
    width: 105,
    height: 105,
    backgroundColor: '#39204F',
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#8B45D6',
  },
  avatarTexto: {
    fontSize: 45,
  },
  nome: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 17,
  },
  subtitulo: {
    color: '#9993A7',
    fontSize: 12,
    marginTop: 7,
  },
  badge: {
    backgroundColor: '#30213F',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 15,
  },
  badgeTexto: {
    color: '#C89DFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#1D1828',
    padding: 20,
    borderRadius: 17,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#30263E',
  },
  cardTitulo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  rotulo: {
    color: '#A99AB9',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  valor: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 9,
  },
  divisor: {
    height: 1,
    backgroundColor: '#382E45',
    marginVertical: 17,
  },
  experiencia: {
    color: '#D9C5F0',
    fontSize: 14,
    fontWeight: 'bold',
  },
  descricao: {
    color: '#9993A7',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 10,
  },
  botao: {
    backgroundColor: '#8B45D6',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 30,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
