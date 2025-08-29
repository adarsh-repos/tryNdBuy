import { Text, View, Image, Pressable, StyleSheet } from "react-native";
import { useAppTheme } from "../../theme/theme";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { useState } from "react";
import { UploadSuccessModal } from '../../components/Modals';
import ActionButton from '../../components/common/ActionButton';
import ImagePreview from '../../components/common/ImagePreview';


const HeaderSection = ({ title, subtitle, active, theme }) => (
  <View style={[styles.headerContainer, { borderColor: theme.colors.border }]}>
    <Text style={[styles.headerTitle, { color: theme.colors[active ? "text" : "lightText"] }]}>{title}</Text>
    <Text style={[styles.headerSubtitle, { color: theme.colors[active ? "text" : "lightText"] }]}>{subtitle}</Text>
  </View>
);

const ProfileUploadScreen = () => {
  const { theme } = useAppTheme();
  const [imageUri, setImageUri] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleImageUpload = async (type) => {
    const options = { mediaType: "photo", selectionLimit: 1 };
    const result = type === "gallery" ? await launchImageLibrary(options) : await launchCamera(options);
    if (!result.didCancel && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderSection title="Facial Attributes" subtitle="Let's add a Photo" active={!!imageUri} theme={theme} />

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.previewContainer}>
          <ImagePreview imageUri={imageUri} theme={theme} />
        </View>

        {imageUri ? (
          <Pressable onPress={() => setModalVisible(true)} style={[styles.uploadButton, { backgroundColor: theme.colors.text }]}>
            <Text style={[styles.uploadButtonText, { color: theme.colors.background }]}>Upload</Text>
          </Pressable>
        ) : (
          <View style={styles.actionContainer}>
            <ActionButton onPress={() => handleImageUpload("gallery")} icon={require("../assets/gallery.png")} label="From Gallery" theme={theme} />
            <ActionButton onPress={() => handleImageUpload("camera")} icon={require("../assets/Camera.png")} label="Take a selfie" theme={theme} />
          </View>
        )}
      </View>

      {/* Modal */}
      <UploadSuccessModal visible={modalVisible} onClose={() => setModalVisible(false)} theme={theme} />
    </View>
  );
};

export default ProfileUploadScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    gap: 8,
  },
  headerTitle: {
    fontSize: 14,
    textTransform: "uppercase",
  },
  headerSubtitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  body: {
    flex: 1,
    gap: 40,
  },
  previewContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrapper: {
    width: "70%",
    aspectRatio: 1,
    borderWidth: 2,
    borderRadius: 100,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    marginBottom: 60,
  },
  uploadButton: {
    padding: 16,
    borderRadius: 4,
    margin: 16,
  },
  uploadButtonText: {
    fontSize: 20,
    textAlign: "center",
    textTransform: "uppercase",
  },
});
