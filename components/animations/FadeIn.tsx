import Animated, { FadeInUp } from "react-native-reanimated";

export default function FadeIn({ children, delay = 0 }: any) {
  return (
    <Animated.View entering={FadeInUp.delay(delay).springify()}>
      {children}
    </Animated.View>
  );
}