import {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View, 
  TextInput, 
  Button, 
  FlatList, 
  Image, 
  Alert,
  ActivityIndicator
} from 'react-native';

export default function App() {
  const [pantallaActual, setPantallaActual] = useState('registro');
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [empleados, setEmpleados] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    descargarEmpleados();
  }, []);
  
  const descargarEmpleados = async () => {
    try {
      const response = await fetch('https://randomuser.me/api/?results=5');
      const data = await response.json();
      
      const empleadosAdaptados = data.results.map((user) => ({
        id: user.login.uuid,
        nombre: `${user.name.first} ${user.name.last}`,
        correo: user.email,
        telefono: user.phone,
        imagen: user.picture.large
      }));

      setEmpleados(empleadosAdaptados);
    } catch (error) {
      console.error('Error al descargar empleados:', error);
    } finally {
      setCargando(false);
    }
  };

  const agregarEmpleadoManual = () => {
    if (nombre.trim() === '' || correo.trim() === '' || telefono.trim() === '') {
      Alert.alert('Error', 'Por favor, complete todos los campos.');
      return;
    }
    if (!correo.includes('@') || !correo.includes('.')) {
      Alert.alert('Error', 'Por favor, ingrese un correo válido.');
      return;
    }
    if (telefono.length !== 10) {
      Alert.alert('Error', 'Por favor, ingrese un número de teléfono válido.');
      return;
    }

    const nuevoEmpleado = {
      id: Date.now().toString(),
      nombre: nombre,
      correo: correo,
      telefono: telefono,
      imagen: `https://i.pravatar.cc/150?u=${Date.now()}` 
    };

    setEmpleados([nuevoEmpleado, ...empleados]);

    Alert.alert('Éxito', 'Empleado agregado correctamente.');
    
    setNombre('');
    setCorreo('');
    setTelefono('');
  };

  if(cargando) {
    return (
      <View style={styles.pantallaCentrada}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.textoCarga}>Cargando empleados...</Text>
      </View>
    );
  }

  if(pantallaActual === 'lista') {
    return (
      <View style={styles.contenedor}>
        <Text style={styles.tituloPrincipal}>Lista de Empleados</Text>
        <Button title="Volver a agregar empleado" onPress={() => setPantallaActual('registro')} color="#0000ff" />
        <FlatList
          data={empleados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.tarjetaUsuario}>
              <Image source={{ uri: item.imagen }} style={styles.imagenPerfil} />
              <View style={styles.infoUsuario}>
                <Text style={styles.nombreUsuario}>{item.nombre}</Text>
                <Text style={styles.textoDetalle}>{item.correo}</Text>
                <Text style={styles.textoDetalle}>{item.telefono}</Text>
              </View>
            </View>
          )}
        />
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.tituloPrincipal}>Nuevo Ingreso</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo"
        value={correo}
        onChangeText={setCorreo}
        keyboardType="email-address" 
      />
      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        value={telefono}
        onChangeText={setTelefono}
        keyboardType="numeric"
        maxLength={10}
      />
      <View style={styles.espaciadoBoton}>
         <Button title="Agregar Empleado" onPress={agregarEmpleadoManual} color="#06ac0e" />
      </View>
      <Button title="Ver Empleados" onPress={() => setPantallaActual('lista')} color="#0000ff" />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
  flex: 1,
  backgroundColor: '#f4f7f6',
  paddingTop: 60,
  paddingHorizontal: 20
  },
  pantallaCentrada: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#ffffff'
  },
  textoCarga: {
  marginTop: 15,
  fontSize: 16,
  color: '#555'
  },
  tituloPrincipal: {
  fontSize: 28,
  fontWeight: 'bold',

  color: '#333',
  marginBottom: 20,
  textAlign: 'center'
  },
  etiqueta: {
  fontSize: 14,
  fontWeight: '600',
  color: '#444',
  marginBottom: 5
  },
  input: {
  backgroundColor: '#fff',
  borderWidth: 1,
  borderColor: '#d1d1d1',
  borderRadius: 8,
  paddingHorizontal: 15,
  height: 45,
  marginBottom: 15
  },
  espaciadoBoton: {
  marginBottom: 15
  },
  tarjetaUsuario: {
  flexDirection: 'row',
  backgroundColor: '#fff',
  padding: 15,
  borderRadius: 10,
  marginBottom: 15,
  elevation: 3,
  shadowColor: '#000',

  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4
  },
  imagenPerfil: {
  width: 60,
  height: 60,
  borderRadius: 30,
  marginRight: 15
  },
  infoUsuario: {
  flex: 1,
  justifyContent: 'center'
  },
  nombreUsuario: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#222'
  },
  textoDetalle: {
  fontSize: 14,
  color: '#555',
  marginTop: 3
  }
});