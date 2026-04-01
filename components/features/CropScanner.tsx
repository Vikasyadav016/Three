import { View, Text } from "react-native";
import { useCamera } from "../../hooks/useCamera";
import Button from "../../components/ui/Button";

export default function Scan() {
  const { openCamera } = useCamera();

  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-lg mb-4">Scan your crop</Text>
      <Button title="Open Camera 📸" onPress={openCamera} />
    </View>
  );
}