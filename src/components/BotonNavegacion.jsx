import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORES } from '../styles/EstilosGlobales';

const BotonNavegacion = ({ titulo, alPresionar, deshabilitado = false }) => {
  return (
    <TouchableOpacity
      style={[estilos.boton, deshabilitado && estilos.botonDeshabilitado]}
      onPress={alPresionar}
      disabled={deshabilitado}
      activeOpacity={0.7}
    >
      <Text style={estilos.textoBoton}>{titulo}</Text>
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  boton: {
    backgroundColor: COLORES.primario,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  },
  botonDeshabilitado: {
    backgroundColor: '#ccc',
  },
  textoBoton: {
    color: COLORES.textoClaro,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BotonNavegacion;