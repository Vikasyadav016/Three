export function useVoice() {
  const startListening = () => {
    console.log("🎤 Listening...");
    // integrate expo-speech / speech-to-text later
  };

  return { startListening };
}