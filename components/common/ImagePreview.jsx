import { View,Image, Text } from 'react-native';

const ImagePreview = ({ imageUri, theme }) => (
  imageUri ? (
    <View style={[styles.imageWrapper, { borderColor: theme.colors.success }]}>
      <Image source={{ uri: imageUri }} style={styles.image} />
    </View>
  ) : (
    <View style={[styles.emptyImageWrapper, { borderColor: theme.colors.border }]}>
      <View style={[styles.emptyIconWrapper, { backgroundColor: theme.colors.background }]}>
        <Text style={[styles.plusIcon, { color: theme.colors.lightText }]}>&#x2715;</Text>
      </View>
      <Text style={[styles.emptyText, { color: theme.colors.lightText }]}>Add an image</Text>
    </View>
  )
);

export default ImagePreview;

const styles = StyleSheet.create({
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
    emptyIconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
  },
    plusIcon: {
    fontSize: 24,
    transform: [{ rotate: "45deg" }],
    marginLeft: 4,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});

