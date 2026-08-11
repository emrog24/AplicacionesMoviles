import {useState, useEffect} from 'react';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator } from 'react-native';

//Estructura basica
export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  useEffect(() => { 
    descargarUsuarios();
  }, []);

  //funcion que se conecta a internet y descarga los usuarios
  const descargarUsuarios = async () => {
    try{
      //Pedimos 10 usuarios a la API
      const respuesta = await fetch('https://randomuser.me/api/?results=10');
      //Convertimos la respuesta a JSON
      const {results} = await respuesta.json();
      //Guardamos la lista de los usuarios en la memoria de la app
      setUsuarios(results);
      setCargando(false);
    } catch (error) {
      console.error('Error al descargar los datos:', error);
      setCargando(false);
    }
  };

  //Pantalla de carga
  if (cargando) {
    return (
      <View style={styles.pantallaCentrada}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Descargando perfiles...</Text>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.tituloPrincipal}>Directorio Global</Text>

      <FlatList
      data={usuarios}
      keyExtractor={(item) => item.email}
      renderItem={({item}) => (
        <View style={styles.TarjetaUsuario}>
          <Image source={{uri: item.picture.large}} style={styles.imagenPerfil} />

          <View style={styles.infoUsuario}>
            <Text style={styles.nombreUsuario}>{item.name.first} {item.name.last}</Text>
            <Text style={styles.emailUsuario}>{item.email}</Text>
            <Text style={styles.paisUsuario}>{item.location.country}</Text>
          </View>
        </View>
      )}  
      />

    </View>
  );
}

//Estilos
const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  tituloPrincipal: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  TarjetaUsuario: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
  },
  imagenPerfil: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  infoUsuario: {
    flex: 1,
  },
  nombreUsuario: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emailUsuario: {
    fontSize: 14,
    color: '#555',
  },
  paisUsuario: {
    fontSize: 14,
    color: '#555',
  },
  pantallaCentrada: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});