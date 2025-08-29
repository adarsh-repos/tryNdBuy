import {Pressable, Image, Text } from 'react-native';

const ActionButton = ({ onPress, icon, label, theme }) => (
  <Pressable style={styles.actionButton} onPress={onPress}>
    <Image source={icon} style={styles.actionIcon} />
    <Text style={[styles.actionLabel, { color: theme.colors.text }]}>{label}</Text>
  </Pressable>
);

export default ActionButton;

const styles = StyleSheet.create({
    actionButton: {
    alignItems: "center",
    gap: 8,
  },
});
