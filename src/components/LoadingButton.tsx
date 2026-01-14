import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    ViewStyle,
} from "react-native";

type Props = {
  title: string;
  loading?: boolean;
  onPress: () => void;
  style?: ViewStyle;
  textColor?: string;
  backgroundColor?: string;
};

export function LoadingButton({
  title,
  loading = false,
  onPress,
  style,
  textColor = "#102216",
  backgroundColor = "#13ec5b",
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={[
        styles.button,
        { backgroundColor },
        loading && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "700",
  },
  disabled: {
    opacity: 0.7,
  },
});
