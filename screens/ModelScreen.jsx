import { useAppTheme } from "../theme/theme";
import { View, Image, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

const ModelScreen = () => {
  const { theme } = useAppTheme();
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Image
        source={require("../assets/model.png")}
        style={styles.modelImage}
      />

      <View style={[styles.bottomCard, { borderColor: theme.colors.border }]}>
        <Text style={[styles.description, { color: theme.colors.text }]}>
          Hi, I am your fashion advisor. Let's get you started with creating
          your mix & match fashion avatar.
        </Text>

        <Pressable onPress={() => navigation.navigate("ProfileUpload")}>
          <Image
            source={require("../assets/ArrowRight.png")}
            style={styles.arrowIcon}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default ModelScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    padding: 16,
  },
  modelImage: {
    width: "80%",
    height: "60%",
    resizeMode: "cover",
  },
  bottomCard: {
    justifyContent: "flex-end",
    gap: 20,
    padding: 16,
    paddingBottom: 20,
    marginBottom: 100,
    borderWidth: 2,
  },
  description: {
    fontSize: 20,
  },
  arrowIcon: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    alignSelf: "flex-end",
  },
});
