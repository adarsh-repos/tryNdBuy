import { Text, View, Image, StyleSheet } from "react-native";
import { useAppTheme } from "../theme/theme";
import FakeLoadingBar from "../components/common/FakeLoadingBar";
import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";

const SplashScreen = () => {
  const { theme } = useAppTheme();
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Model");
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Image
        source={require("../assets/splash1.png")}
        style={styles.logo}
      />

      <View style={styles.loadingSection}>
        <Text style={[styles.loadingText, { color: theme.colors.text }]}>
          Loading Brands...
        </Text>
        <FakeLoadingBar duration={3000} width={200} />
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 20,
  },
  logo: {
    width: "80%",
    height: "60%",
    resizeMode: "contain",
  },
  loadingSection: {
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
    paddingBottom: 20,
    marginBottom: 100,
  },
  loadingText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});
