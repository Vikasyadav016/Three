import { Text, TouchableOpacity } from "react-native";

export default function Button({ title, onPress, variant = "primary" }: any) {
  const base = "py-3 rounded-xl items-center";

  const styles:any = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    outline: "border border-primary",
  };

  const textStyles:any = {
    primary: "text-white",
    secondary: "text-white",
    outline: "text-primary",
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${base} ${styles[variant]}`}
    >
      <Text className={`font-semibold ${textStyles[variant]}`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}