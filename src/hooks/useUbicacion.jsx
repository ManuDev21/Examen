import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

const useUbicacion = () => {
  const [ubicacion, setUbicacion] = useState(null);
  const [errorMensaje, setErrorMensaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setErrorMensaje('Permiso de ubicación denegado.');
        setCargando(false);
        return;
      }

      let localizacion = await Location.getCurrentPositionAsync({});
      setUbicacion(localizacion);
      setCargando(false);
    })();
  }, []);

  return { ubicacion, errorMensaje, cargando };
};

export default useUbicacion;