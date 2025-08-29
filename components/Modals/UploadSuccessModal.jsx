import FakeLoadingBar from '../common/FakeLoadingBar';
import { View, Text, Modal, Image } from "react-native";

const UploadSuccessModal = ({ visible, onClose, theme }) => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <View style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}>
      <Image source={require("../assets/success.png")} style={styles.modalImage} />
      <Text style={[styles.modalText, { color: theme.colors.text }]}>
        Selfie captured perfectly! {"\n"} Let's build your own fashion avatar
      </Text>
      <FakeLoadingBar duration={3000} width={"80%"} />
      <Text onPress={onClose} style={[styles.modalClose, { color: theme.colors.text }]}>&#x2715;</Text>
    </View>
  </Modal>
);

export default UploadSuccessModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  modalImage: {
    width: 120,
    height: 120,
    resizeMode: "cover",
  },
  modalText: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  modalClose: {
    fontSize: 24,
    position: "absolute",
    top: 0,
    right: 20,
  },
});
