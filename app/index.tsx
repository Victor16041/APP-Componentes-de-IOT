import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Home() {
  const go = () => {
    router.push("/(tabs)");
  };

  return (
    <LinearGradient
      colors={["#000000", "#535353"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={s.container}
    >
      <View style={s.imagesRow}>
        <View style={s.imageContainer}>
          <Image
            source={require("@/assets/images/fotovictor.png")}
            style={s.image}
          />
          <Text style={s.name}>Victor</Text>
        </View>

        <View style={s.imageContainer}>
          <Image
            source={require("@/assets/images/fotodavi.png")}
            style={s.image}
          />
          <Text style={s.name}>Davi</Text>
        </View>

        <View style={s.imageContainer}>
          <Image
            source={require("@/assets/images/fotogabriel.jpg")}
            style={s.image}
          />
          <Text style={s.name}>Gabriel</Text>
        </View>
      </View>

      <Text style={s.title}>App Massa</Text>

      <Text style={s.subtitle}>
        Componentes IOT{"\n"}
        e suas funções ➜
      </Text>

      <TouchableOpacity style={s.button} onPress={go} activeOpacity={0.8}>
        <Text style={s.buttonText}>Ir para os componentes ➜</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  imagesRow: {
    flexDirection: "row",
    marginBottom: 30,
    gap: 16,
  },

  imageContainer: {
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  name: {
    marginTop: 6,
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "500",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff0f0",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#6C63FF",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },

  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
