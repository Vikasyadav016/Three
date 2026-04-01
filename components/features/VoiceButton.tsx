import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function VoiceButton() {
  const scale = useSharedValue(1);

  scale.value = withRepeat(withTiming(1.15, { duration: 800 }), -1, true);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={style}>
      <TouchableOpacity className="bg-secondary p-4 rounded-full shadow-lg">
        <Ionicons name="mic" size={22} color="white" />
      </TouchableOpacity>
    </Animated.View>
  );
}