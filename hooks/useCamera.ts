export function useCamera() {
  const openCamera = () => {
    console.log("📸 Open camera");
    // integrate expo-image-picker or camera
  };

  return { openCamera };
}