import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import InicioPantalla from '../screens/InicioPantalla';
import DetallePantalla from '../screens/DetallePantalla';
import GPSPantalla from '../screens/GPSPantalla';
import { COLORES } from '../styles/EstilosGlobales';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const InicioStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: COLORES.primario },
      headerTintColor: COLORES.textoClaro, 
      headerTitleStyle: { fontWeight: 'bold' },
    }}
  >
    <Stack.Screen 
      name="ListaProductos" 
      component={InicioPantalla} 
      options={{ title: 'Catálogo Principal' }} 
    />

    <Stack.Screen 
      name="Detalle" 
      component={DetallePantalla} 
      options={{ title: 'Detalle del Producto' }} 
    />
  </Stack.Navigator>
);

const NavegadorPrincipal = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false, 
          tabBarActiveTintColor: COLORES.secundario,
          tabBarInactiveTintColor: COLORES.primario,
          tabBarStyle: { backgroundColor: COLORES.tarjeta },
          tabBarIcon: ({ color, size }) => {
            let nombreIcono;
            if (route.name === 'InicioApp') {
              nombreIcono = 'home-outline';
            } else if (route.name === 'UbicacionApp') {
              nombreIcono = 'map-outline';
            } else if (route.name === 'MultimediaApp') {
              nombreIcono = 'camera-outline';
            }
            return <Icon name={nombreIcono} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen 
          name="InicioApp" 
          component={InicioStack} 
          options={{ title: 'Productos' }} 
        />
        <Tab.Screen 
          name="UbicacionApp" 
          component={GPSPantalla} 
          options={{ title: 'GPS' }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default NavegadorPrincipal;