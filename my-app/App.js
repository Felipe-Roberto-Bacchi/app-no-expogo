import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, Animated, Pressable, Easing } from "react-native";
import { useRef, useState, useEffect } from "react";

export default function App() {
  const scaleAnim = useRef(new Animated.Value(1)).current; // animação do botão
  const colorAnim = useRef(new Animated.Value(0)).current; // cores RGB
  const imgScale = useRef(new Animated.Value(1)).current;  // escala da imagem
  const [count, setCount] = useState(0);

  // animação RGB do botão
  useEffect(() => {
    Animated.loop(
      Animated.timing(colorAnim, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: false,
      })
    ).start();
  }, [colorAnim]);

  const bgColor = colorAnim.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ["red", "yellow", "green", "blue", "red"],
  });

  const handlePress = () => {
    // animação do botão
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // aumenta a escala da imagem
    Animated.spring(imgScale, {
      toValue: 1 + (count + 1) * 0.1,
      useNativeDriver: true,
    }).start();

    // incrementa o contador
    setCount((prev) => prev + 1);
  };

  return (
    <Animated.View style={styles.container}>
      {/* Botão Login */}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Pressable onPress={handlePress}>
          <Animated.View style={[styles.button, { backgroundColor: bgColor }]}>
            <Text style={styles.buttonText}>Login</Text>
          </Animated.View>
        </Pressable>
      </Animated.View>

      {/* Contador */}
      <Text style={styles.counter}>Cliques: {count}</Text>

      {/* Imagem local clicável */}
      <Pressable onPress={handlePress}>
        <Animated.Image
          source={require("C:/Users/notga/OneDrive/Área de Trabalho/falcudade/quarto semetre/Augusto/my-app/assets/download.png")} // <-- imagem local
          style={[styles.image, { transform: [{ scale: imgScale }] }]}
          resizeMode="contain"
        />
      </Pressable>

      <StatusBar style="auto" />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 5,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  counter: {
    marginBottom: 20,
    fontSize: 24,
    color: "#fff",
  },
  image: {
    width: 120,
    height: 120,
  },
});
