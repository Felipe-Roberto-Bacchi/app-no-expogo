import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, Animated, Easing, Image } from "react-native";
import { useRef, useEffect } from "react";

export default function App() {
  const colorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(colorAnim, {
        toValue: 1,
        duration: 8000, // tempo total para percorrer as cores (8s)
        easing: Easing.linear, // transição constante
        useNativeDriver: false,
      })
    ).start();
  }, [colorAnim]);

  // Interpola o valor numérico em um gradiente de cores
  const bgColor = colorAnim.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ["red", "yellow", "green", "blue", "red"], 
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Texto */}
      <Text style={styles.text}>ola mundo  🎅</Text>

      {/* Imagem local (certifique-se que está em ./assets/images.png) */}
      <Image 
        source={require("C:/Users/notga/OneDrive/Área de Trabalho/falcudade/quarto semetre/Augusto/my-app/assets/download.png")} 
        style={{ width: 150, height: 150, marginTop: 20 }}
      />

      /*{/* Imagem da internet */}

      

      {/*       <Image
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        style={{ width: 100, height: 100, marginTop: 20 }} */}

      <StatusBar style="auto" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
});
