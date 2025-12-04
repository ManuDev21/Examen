import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { ESTILOS_GLOBALES, COLORES, SOMBRAS } from '../styles/EstilosGlobales';

const DetallePantalla = ({ route }) => {
  const { producto } = route.params; 

  return (
    <ScrollView style={ESTILOS_GLOBALES.contenedorPrincipal}>
      <View style={estilos.contenedorImagen}>
        <Image 
          source={{ uri: producto.image }} 
          style={estilos.imagen} 
          resizeMode="contain" 
        />
      </View>
      
      <View style={[estilos.detalleContenedor, SOMBRAS.estilo]}>
        <Text style={estilos.categoria}>{producto.category}</Text>
        <Text style={estilos.titulo}>{producto.title}</Text>
        <Text style={estilos.precio}>${producto.price.toFixed(2)}</Text>
        
        <View style={estilos.seccion}>
          <Text style={estilos.subtitulo}>Descripción</Text>
          <Text style={estilos.descripcion}>{producto.description}</Text>
        </View>

        <View style={estilos.seccion}>
          <Text style={estilos.subtitulo}>Valoración</Text>
          <Text style={estilos.rating}>
            ⭐️ {producto.rating.rate} ({producto.rating.count} opiniones)
          </Text>
        </View>

      </View>
    </ScrollView>
  );
};

const estilos = StyleSheet.create({
  contenedorImagen: {
    height: 300,
    backgroundColor: COLORES.acento,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  imagen: {
    width: '80%',
    height: '80%',
  },
  detalleContenedor: {
    backgroundColor: COLORES.tarjeta,
    marginHorizontal: 15,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  categoria: {
    fontSize: 14,
    color: COLORES.secundario,
    fontWeight: '500',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORES.textoOscuro,
    marginBottom: 10,
  },
  precio: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORES.primario,
    marginBottom: 20,
  },
  seccion: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORES.primario,
    marginBottom: 5,
  },
  descripcion: {
    fontSize: 16,
    color: COLORES.textoOscuro,
    lineHeight: 24,
  },
  rating: {
    fontSize: 16,
    color: COLORES.textoOscuro,
  },
});

export default DetallePantalla;