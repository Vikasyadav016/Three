import { LinearGradient } from "expo-linear-gradient";

export default function GradientBackground({ children }: any) {
  return (
    <LinearGradient
      colors={["#2E7D32", "#66BB6A"]}
      className="px-6 pt-16 pb-12 rounded-b-3xl"
    >
      {children}
    </LinearGradient>
  );
}