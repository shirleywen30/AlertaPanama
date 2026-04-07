// @ts-nocheck
import { useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [alertas, setAlertas] = useState([
    {
      id: '1',
      titulo: 'Accidente en la Vía España',
      categoria: 'Tráfico',
      tiempo: 'hace 5 minutos',
      usuario: 'Carlos M.',
    },
    {
      id: '2',
      titulo: 'Lluvia fuerte en San Miguelito',
      categoria: 'Clima',
      tiempo: 'hace 23 minutos',
      usuario: 'María R.',
    },
    {
      id: '3',
      titulo: 'Corte de agua en Chorrera',
      categoria: 'Servicios',
      tiempo: 'hace 1 hora',
      usuario: 'Pedro L.',
    },
  ]);

  const colorCategoria = (categoria) => {
    if (categoria === 'Tráfico') return '#ff6b6b';
    if (categoria === 'Clima') return '#4fc3f7';
    if (categoria === 'Servicios') return '#ffd93d';
    if (categoria === 'Emergencia') return 'rgb(231, 23, 23)';
    return '#aaaaaa';
  };

  const [nuevoTitulo, setNuevoTitulo] = useState('');
  const [nuevaCategoria, setNuevaCategoria] = useState('Tráfico');
  const categorias = ['Tráfico', 'Clima', 'Servicios', 'Emergencia'];

  const agregarAlerta = () => {
    if (nuevoTitulo.trim() === '') return;

    const alerta = {
      id: Date.now().toString(),
      titulo: nuevoTitulo,
      categoria: nuevaCategoria,
      tiempo: 'ahora mismo',
      usuario: 'Tú',
    };

    setAlertas([alerta, ...alertas]);
    setNuevoTitulo('');
  };

  const eliminarAlerta = (id) => {
    setAlertas(alertas.filter((alerta) => alerta.id !== id));
  };

  return (
    <View style={styles.contenedor}>
      <FlatList
        data={alertas}
        keyExtractor={(item) => item.id}
        style={styles.lista}
        contentContainerStyle={{ paddingBottom: 40 }}

        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.titulo}>Alerta Panamá</Text>
              <Text style={styles.subtitulo}>{alertas.length} alertas activas</Text>
            </View>

            <View style={styles.formulario}>
              <TextInput
                style={styles.input}
                placeholder="¿Qué está pasando?"
                placeholderTextColor="#666"
                value={nuevoTitulo}
                onChangeText={setNuevoTitulo}
              />

              <View style={styles.categorias}>
                {categorias.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.chipCategoria,
                      nuevaCategoria === cat && styles.chipSeleccionado,
                    ]}
                    onPress={() => setNuevaCategoria(cat)}
                  >
                    <Text
                      style={[
                        styles.chipTexto,
                        nuevaCategoria === cat && styles.chipTextoSeleccionado,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.boton} onPress={agregarAlerta}>
                <Text style={styles.botonTexto}>Publicar</Text>
              </TouchableOpacity>
            </View>
          </View>
        }

        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <Text style={[styles.categoria, { color: colorCategoria(item.categoria) }]}>
              {item.categoria}
            </Text>
            <Text style={styles.tituloAlerta}>{item.titulo}</Text>

            <View style={styles.tarjetaPie}>
              <Text style={styles.pie}>
                {item.usuario} · {item.tiempo}
              </Text>

              {item.usuario === 'Tú' && (
                <TouchableOpacity onPress={() => eliminarAlerta(item.id)}>
                  <Text style={styles.eliminar}>Eliminar</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#0a0a23',
    paddingTop: StatusBar.currentHeight || 0,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'flex-start',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitulo: {
    fontSize: 16,
    color: '#aaaaaa',
    marginTop: 8,
  },
  lista: {
    width: '100%',
    paddingHorizontal: 16,
  },
  tarjeta: {
    backgroundColor: '#1a1a3e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  categoria: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  tituloAlerta: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  pie: {
    fontSize: 12,
    color: '#aaaaaa',
  },
  formulario: {
    width: '100%',
    marginBottom: 16,
    gap: 8,
  },
  input: {
    backgroundColor: '#1a1a3e',
    borderRadius: 12,
    padding: 14,
    color: '#ffffff',
    fontSize: 14,
  },
  boton: {
    backgroundColor: '#4fc3f7',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  botonTexto: {
    color: '#0a0a23',
    fontWeight: 'bold',
    fontSize: 14,
  },
  categorias: {
    flexDirection: 'row',
    gap: 8,
  },
  chipCategoria: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#4fc3f7',
  },
  chipSeleccionado: {
    backgroundColor: '#4fc3f7',
  },
  chipTexto: {
    color: '#4fc3f7',
    fontSize: 12,
  },
  chipTextoSeleccionado: {
    color: '#0a0a23',
    fontWeight: 'bold',
  },
  tarjetaPie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  eliminar: {
    color: '#ff6b6b',
    fontSize: 12,
    fontWeight: 'bold',
  },
});