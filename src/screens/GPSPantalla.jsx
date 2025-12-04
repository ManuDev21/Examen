import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import useUbicacion from '../hooks/useUbicacion';
import { ESTILOS_GLOBALES, COLORES } from '../styles/EstilosGlobales';

const GPSPantalla = () => {
  const { ubicacion, errorMensaje, cargando } = useUbicacion(); 
  return (
    <View style={estilos.contenedor}>
      <Text style={ESTILOS_GLOBALES.tituloPrincipal}> Geolocalización</Text>

      {cargando && (
        <View>
          <ActivityIndicator size="large" color={COLORES.primario} />
          <Text style={estilos.textoInfo}>Buscando ubicación...</Text>
        </View>
      )}

      {errorMensaje && (
        <Text style={estilos.textoError}>
          Error: {errorMensaje}. Por favor, conceda el permiso de ubicación.
        </Text>
      )}

      {ubicacion && (
        <View style={estilos.tarjetaUbicacion}>
          <Text style={estilos.textoEtiqueta}>Captura de Pantalla: Ubicación en Uso</Text>
          <Text style={estilos.textoValor}>Latitud: {ubicacion.coords.latitude}</Text>
          <Text style={estilos.textoValor}>Longitud: {ubicacion.coords.longitude}</Text>
          <Text style={estilos.textoValor}>Precisión: {ubicacion.coords.accuracy}m</Text>
          <Text style={estilos.textoInfo}>El sensor GPS está activo y en uso.</Text>
        </View>
      )}
    </View>
  );
};

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 20,
    backgroundColor: COLORES.fondo,
  },
  tarjetaUbicacion: {
    backgroundColor: COLORES.tarjeta,
    padding: 20,
    borderRadius: 10,
    width: '90%',
    marginTop: 20,
    borderLeftWidth: 5,
    borderLeftColor: COLORES.secundario,
  },
  textoEtiqueta: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORES.primario,
    marginBottom: 5,
  },
  textoValor: {
    fontSize: 16,
    color: COLORES.textoOscuro,
    marginBottom: 5,
  },
  textoError: {
    color: 'red',
    textAlign: 'center',
    marginHorizontal: 20,
  },
  textoInfo: {
    marginTop: 10,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#666',
  }
});

export default GPSPantalla;