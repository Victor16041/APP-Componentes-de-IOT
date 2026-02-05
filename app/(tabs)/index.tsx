import dados from '@/assets/constants/mock1';
import { Item } from '@/components/item';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <>
    
      <Text style={s.title}>Componentes 1</Text>

      <View />

      <SafeAreaView style={s.wrapList}>
        <FlatList
          data={dados}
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
    color: '#000000',
    paddingBottom: 10,
    textAlign: 'center',
  },
  wrapList: {
    flex: 1,
    backgroundImage: 'linear-gradient(135deg, #c4c4c4, #535353)',
  },
}
); 
