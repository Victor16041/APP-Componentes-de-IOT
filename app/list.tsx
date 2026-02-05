import dados from '@/assets/constants/mock1';
import { Item } from '@/components/item';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function List() {
  return (
    <>
      <Text style={s.title}>Sensores de Temperatura</Text>

      <SafeAreaView style={s.wrapList}>
        <FlatList
          data={dados}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <Item
              nome={item.nome}
              descricao={item.descricao}
              imagem={item.imagem}
            />
          )}
        />
      </SafeAreaView>
    </>
  );
}

const s = StyleSheet.create({
  title: {
    fontSize: 32,
    backgroundColor: '#222831',
    color: '#e7c3c3',
    paddingVertical: 10,
    textAlign: 'center',
  },
  wrapList: {
    flex: 1,
  },
  imagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: '#393E46',
  },
});
