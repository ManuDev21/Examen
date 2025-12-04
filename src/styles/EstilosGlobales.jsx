import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const COLORES = {
  primario: '#4F6367', 
  secundario: '#FE5F55',
  fondo: '#FAF8F4',
  tarjeta: '#FFFFFF', 
  textoOscuro: '#1E1E1E', 
  textoClaro: '#FFFFFF',
  acento: '#B8D8D8',
};

export const SOMBRAS = {
  elevacion: 5,
  estilo: {
    shadowColor: COLORES.textoOscuro, 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
  },
};

export const ESTILOS_GLOBALES = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: COLORES.fondo, 
  },
  tituloPrincipal: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORES.primario,
    marginBottom: 10,
    marginTop: 10,
    textAlign: 'center',
  },
  centroPantalla: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORES.fondo,
  }
});