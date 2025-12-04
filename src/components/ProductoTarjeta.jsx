import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORES, SOMBRAS } from '../styles/EstilosGlobales';

const ProductoTarjeta = ({ producto, alPresionar }) => {
  return (
    <TouchableOpacity
      style={[estilos.tarjeta, SOMBRAS.estilo]}
      onPress={() => alPresionar(producto)}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: producto.image }}
        style={estilos.imagen}
        resizeMode="contain"
      />
      <View style={estilos.infoContenedor}>
        <Text style={estilos.titulo} numberOfLines={2}>
          {producto.title}
        </Text>
        <Text style={estilos.precio}>
          ${producto.price.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: COLORES.tarjeta,
    borderRadius: 12,
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagen: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
    backgroundColor: COLORES.acento,
  },
  infoContenedor: {
    flex: 1,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.textoOscuro,
    marginBottom: 5,
  },
  precio: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORES.secundario,
  },
});

export default ProductoTarjeta;