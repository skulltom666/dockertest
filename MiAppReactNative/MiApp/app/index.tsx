import React, { useState } from 'react';
import { Text, TextInput, Button, View, Alert } from 'react-native';

export default function App() {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text>Login</Text>

      <TextInput
        placeholder="Usuario"
        value={usuario}
        onChangeText={setUsuario}
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <TextInput
        placeholder="Clave"
        value={clave}
        onChangeText={setClave}
        secureTextEntry
        style={{ borderWidth: 1, marginVertical: 10 }}
      />

      <Button
        title="Ingresar"
        onPress={() => Alert.alert("Bienvenido " + usuario)}
      />
    </View>
  );
}
