import { Image } from 'expo-image';
import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

export const Item = ({ nome, descricao, imagem }: {nome: string; descricao: string; imagem: string;}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const zoomIn = () => {
    Animated.spring(scale, {
      toValue: 1.05,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  const zoomOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={s.itemList}>
      <Pressable onHoverIn={zoomIn} onHoverOut={zoomOut}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <Image
            style={s.imageStyle}
            source={imagem}
            contentFit="cover"
          />
        </Animated.View>
      </Pressable>

      <Text style={s.txt}>{nome}</Text>
      <Text style={s.txt2}>{descricao}</Text>
    </View>
  );
};

const s = StyleSheet.create({
  itemList: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#d1d1d1',
    margin: 10,
    height: 320,
    paddingHorizontal: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 10,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
    padding: 20,
  },

  imageStyle: {
    width: 200,
    height: 100,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
  },

  txt: {
    color: '#000000',
    fontSize: 17,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -2, height: 2 },
    textShadowRadius: 10,
  },

  txt2: {
    color: '#000000',
    fontSize: 15,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -2, height: 2 },
    textShadowRadius: 10,
  },
});
