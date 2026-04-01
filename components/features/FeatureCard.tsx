import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function FeatureCard({ icon, title, desc }: any) {
  return (
    <View className="w-[48%] bg-gray-50 p-4 rounded-2xl mb-4">

      <View className="bg-green-100 w-10 h-10 rounded-full items-center justify-center">
        <Ionicons name={icon} size={20} color="#2E7D32" />
      </View>

      <Text className="mt-3 font-semibold text-gray-800">
        {title}
      </Text>

      <Text className="text-gray-500 text-sm mt-1">
        {desc}
      </Text>
    </View>
  );
}