import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet } from 'react-native';
import ProductoTarjeta from '../components/ProductoTarjeta';
import { obtenerProductos } from '../api/ProductosAPI';
import { ESTILOS_GLOBALES, COLORES } from '../styles/EstilosGlobales';

const InicioPantalla = ({ navigation }) => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDatos = async () => {
      const listaProductos = await obtenerProductos();
      setProductos(listaProductos);
      setCargando(false);
    };
    cargarDatos();
  }, []);

  const navegarADetalle = (producto) => {
    navigation.navigate('Detalle', { producto }); 
  };

  if (cargando) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={COLORES.primario} />
        <Text style={{ marginTop: 10, color: COLORES.textoOscuro }}>Cargando productos...</Text>
      </View>
    );
  }

  return (
    <View style={ESTILOS_GLOBALES.contenedorPrincipal}>
      <Text style={ESTILOS_GLOBALES.tituloPrincipal}>Catálogo de Productos</Text>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          // Uso de componente reutilizable ProductoTarjeta
          <ProductoTarjeta producto={item} alPresionar={navegarADetalle} />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={() => (
          <Text style={estilos.mensajeVacio}>No hay productos disponibles.</Text>
        )}
      />
    </View>
  );
};

const estilos = StyleSheet.create({
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORES.fondo,
  },
  mensajeVacio: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 18,
    color: COLORES.textoOscuro,
  },
});

export default InicioPantalla;