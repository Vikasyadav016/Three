import { View, Text } from "react-native";

export default function Section({ title, children }: any) {
  return (
    <View className="px-6 mt-8">
      {title && (
        <Text className="text-xl font-bold text-dark mb-4">
          {title}
        </Text>
      )}
      {children}
    </View>
  );
}