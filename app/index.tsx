import React from "react";
import {
    ScrollView,
    Text,
    View,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ImageBackground,
} from "react-native";
import FeatureCard from "@/components/features/FeatureCard";
import VoiceButton from "@/components/features/VoiceButton";
import Screen from "@/components/ui/Screen";
import FadeIn from "@/components/animations/FadeIn";
import ScalePress from "@/components/animations/ScalePress";

export default function Landing() {
    const handleSectionPress = (title: string, message: string) => {
        Alert.alert(title, message);
    };

    return (
        <Screen>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.container, { flexGrow: 1 }]}
            >
                {/* HERO CARD */}
                <FadeIn>
                    <ScalePress>
                        <TouchableOpacity
                            onPress={() =>
                                handleSectionPress(
                                    "Smart Farming",
                                    "Welcome to AI-powered farming! Get crop advisory, weather insights, and market prices."
                                )
                            }
                        >
                            <View style={[styles.card, styles.heroCard]}>
                                <Text style={styles.heroTitle}>Smart Farming 🌾</Text>
                                <Text style={styles.heroSubtitle}>
                                    AI-powered crop advisory, weather insights & best market prices.
                                </Text>

                                <View style={styles.heroButtons}>
                                    <ScalePress>
                                        <View style={styles.getStartedBtn}>
                                            <Text style={styles.getStartedText}>Get Started</Text>
                                        </View>
                                    </ScalePress>
                                    <VoiceButton />
                                </View>
                            </View>
                        </TouchableOpacity>
                    </ScalePress>
                </FadeIn>

                {/* FEATURES CARD */}
                <FadeIn delay={100}>
                    <View style={[styles.card, styles.featureCard]}>
                        <Text style={styles.cardTitle}>Explore Features</Text>
                        <ScalePress>
                            <View style={[styles.card, styles.featureCard]}>
                                <FeatureCard
                                    icon="camera"
                                    title="Crop Doctor"
                                    desc="Detect disease instantly"
                                />
                            </View>
                        </ScalePress>

                        <ScalePress>
                            <View style={[styles.card, styles.featureCard]}>
                                <FeatureCard
                                    icon="cloud"
                                    title="Weather AI"
                                    desc="Smart irrigation planning"
                                />
                            </View>
                        </ScalePress>
                        <ScalePress>
                            <View style={[styles.card, styles.featureCard]}>
                                <FeatureCard
                                    icon="bulb"
                                    title="AI Advisory"
                                    desc="Personalized guidance"
                                />
                            </View>
                        </ScalePress>
                        <ScalePress>
                            <View style={[styles.card, styles.featureCard]}>
                                <FeatureCard
                                    icon="cash"
                                    title="Market Prices"
                                    desc="Sell at best rates"
                                />
                            </View>
                        </ScalePress>
                    </View>
                </FadeIn>

                {/* HOW IT WORKS CARD - Updated */}
                <FadeIn delay={200}>
                    <ScalePress>
                        <TouchableOpacity
                            onPress={() =>
                                handleSectionPress(
                                    "How It Works",
                                    "Simple 3-step process: Upload crop image, AI detects disease, get instant solution!"
                                )
                            }
                        >
                            <ImageBackground
                                // source={require("@/assets/images/react-logo@2x.png.jpg")} // your crop/field image
                                style={[styles.card, styles.howItWorksCard]}
                                imageStyle={{ borderRadius: 20, opacity: 0.15 }}
                            >
                                <Text style={styles.cardTitle}>How It Works</Text>

                                <View style={styles.howItWorksContainer}>
                                    <View style={styles.stepCard}>
                                        <Text style={styles.stepEmoji}>📸</Text>
                                        <Text style={styles.stepText}>Upload crop image</Text>
                                    </View>

                                    <View style={styles.stepCard}>
                                        <Text style={styles.stepEmoji}>🤖</Text>
                                        <Text style={styles.stepText}>AI detects disease</Text>
                                    </View>

                                    <View style={styles.stepCard}>
                                        <Text style={styles.stepEmoji}>🌾</Text>
                                        <Text style={styles.stepText}>Get instant solution</Text>
                                    </View>
                                </View>
                            </ImageBackground>
                        </TouchableOpacity>
                    </ScalePress>
                </FadeIn>

                {/* VOICE CTA CARD */}
                <FadeIn delay={300}>
                    <ScalePress>
                        <TouchableOpacity
                            onPress={() =>
                                handleSectionPress(
                                    "Voice Assistant",
                                    "Use voice commands in Hindi, Punjabi and more languages to get farming advice instantly!"
                                )
                            }
                        >
                            <View style={[styles.card, styles.voiceCard]}>
                                <Text style={styles.voiceTitle}>🎤 Speak & Get Answers</Text>
                                <Text style={styles.voiceSubtitle}>
                                    Use voice in Hindi, Punjabi & more.
                                </Text>

                                <ScalePress>
                                    <View style={styles.voiceBtn}>
                                        <Text style={styles.voiceBtnText}>Start Voice Assistant</Text>
                                    </View>
                                </ScalePress>
                            </View>
                        </TouchableOpacity>
                    </ScalePress>
                </FadeIn>

                {/* FINAL CTA */}
                <FadeIn delay={400}>
                    <ScalePress>
                        <TouchableOpacity
                            onPress={() =>
                                handleSectionPress(
                                    "Start Farming Smarter",
                                    "Ready to revolutionize your farming? Let's get started with AI-powered agriculture!"
                                )
                            }
                        >
                            <View style={[styles.card, styles.finalCTA]}>
                                <Text style={styles.finalText}>Start Farming Smarter 🚀</Text>
                            </View>
                        </TouchableOpacity>
                    </ScalePress>
                </FadeIn>
            </ScrollView>
        </Screen>
    );
}

// Updated Styles
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 30,
        backgroundColor: "#F9FAFB",
    },
    card: {
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
        elevation: 6,
    },
    heroCard: {
        backgroundColor: "#2E7D32",
    },
    heroTitle: {
        fontSize: 28,
        color: "#fff",
        fontWeight: "bold",
        marginBottom: 8,
    },
    heroSubtitle: {
        fontSize: 16,
        color: "#fff",
        marginBottom: 16,
    },
    heroButtons: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
    },
    getStartedBtn: {
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 15,
        marginRight: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },
    getStartedText: {
        color: "#2E7D32",
        fontWeight: "600",
    },
    featureCard: {
        backgroundColor: "#fff",
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#111",
    },
    featureGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    // Updated HOW IT WORKS
    howItWorksCard: {
        backgroundColor: "#8B5E3C", // earthy brown base
        padding: 20,
    },
    howItWorksContainer: {
        flexDirection: "column",
        gap: 12,
    },
    stepCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFF",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    stepEmoji: {
        fontSize: 22,
        marginRight: 10,
    },
    stepText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#374151",
    },
    voiceCard: {
        backgroundColor: "#388E3C",
        padding: 20,
    },
    voiceTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#fff",
    },
    voiceSubtitle: {
        fontSize: 14,
        color: "#fff",
        marginTop: 6,
        marginBottom: 12,
    },
    voiceBtn: {
        backgroundColor: "#fff",
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        elevation: 4,
    },
    voiceBtnText: {
        color: "#388E3C",
        fontWeight: "bold",
    },
    finalCTA: {
        backgroundColor: "#2E7D32",
        alignItems: "center",
        paddingVertical: 20,
    },
    finalText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
});


// import React, { useRef, useState } from "react";
// import {
//   FlatList,
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   ImageBackground,
//   Alert,
// } from "react-native";
// import FeatureCard from "@/components/features/FeatureCard";
// import VoiceButton from "@/components/features/VoiceButton";
// import ScalePress from "@/components/animations/ScalePress";
// import FadeIn from "@/components/animations/FadeIn";
// import Screen from "@/components/ui/Screen";

// const { width, height } = Dimensions.get("window");

// export default function Landing() {
//   const flatListRef = useRef<FlatList>(null);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const sections = [
//     {
//       key: "hero",
//       content: (
//         <FadeIn>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 Alert.alert(
//                   "Smart Farming",
//                   "Welcome to AI-powered farming! Get crop advisory, weather insights, and market prices."
//                 )
//               }
//             >
//               <View style={[styles.card, styles.heroCard]}>
//                 <Text style={styles.heroTitle}>Smart Farming 🌾</Text>
//                 <Text style={styles.heroSubtitle}>
//                   AI-powered crop advisory, weather insights & best market prices.
//                 </Text>
//                 <View style={styles.heroButtons}>
//                   <ScalePress>
//                     <View style={styles.getStartedBtn}>
//                       <Text style={styles.getStartedText}>Get Started</Text>
//                     </View>
//                   </ScalePress>
//                   <VoiceButton />
//                 </View>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "features",
//       content: (
//         <FadeIn delay={100}>
//           <View style={[styles.card, styles.featureCard]}>
//             <Text style={styles.cardTitle}>Explore Features</Text>
//             <ScalePress>
//               <FeatureCard icon="camera" title="Crop Doctor" desc="Detect disease instantly" />
//             </ScalePress>
//             <ScalePress>
//               <FeatureCard icon="cloud" title="Weather AI" desc="Smart irrigation planning" />
//             </ScalePress>
//             <ScalePress>
//               <FeatureCard icon="bulb" title="AI Advisory" desc="Personalized guidance" />
//             </ScalePress>
//             <ScalePress>
//               <FeatureCard icon="cash" title="Market Prices" desc="Sell at best rates" />
//             </ScalePress>
//           </View>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "howItWorks",
//       content: (
//         <FadeIn delay={200}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 Alert.alert(
//                   "How It Works",
//                   "Simple 3-step process: Upload crop image, AI detects disease, get instant solution!"
//                 )
//               }
//             >
//               <ImageBackground
//                 style={[styles.card, styles.howItWorksCard]}
//                 imageStyle={{ borderRadius: 20, opacity: 0.15 }}
//               >
//                 <Text style={styles.cardTitle}>How It Works</Text>
//                 <View style={styles.howItWorksContainer}>
//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>📸</Text>
//                     <Text style={styles.stepText}>Upload crop image</Text>
//                   </View>
//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>🤖</Text>
//                     <Text style={styles.stepText}>AI detects disease</Text>
//                   </View>
//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>🌾</Text>
//                     <Text style={styles.stepText}>Get instant solution</Text>
//                   </View>
//                 </View>
//               </ImageBackground>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "voice",
//       content: (
//         <FadeIn delay={300}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 Alert.alert(
//                   "Voice Assistant",
//                   "Use voice commands in Hindi, Punjabi and more languages to get farming advice instantly!"
//                 )
//               }
//             >
//               <View style={[styles.card, styles.voiceCard]}>
//                 <Text style={styles.voiceTitle}>🎤 Speak & Get Answers</Text>
//                 <Text style={styles.voiceSubtitle}>Use voice in Hindi, Punjabi & more.</Text>
//                 <ScalePress>
//                   <View style={styles.voiceBtn}>
//                     <Text style={styles.voiceBtnText}>Start Voice Assistant</Text>
//                   </View>
//                 </ScalePress>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "finalCTA",
//       content: (
//         <FadeIn delay={400}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 Alert.alert(
//                   "Start Farming Smarter",
//                   "Ready to revolutionize your farming? Let's get started with AI-powered agriculture!"
//                 )
//               }
//             >
//               <View style={[styles.card, styles.finalCTA]}>
//                 <Text style={styles.finalText}>Start Farming Smarter 🚀</Text>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       ),
//     },
//   ];

//   const onViewableItemsChanged = ({ viewableItems }: any) => {
//     if (viewableItems.length > 0) setCurrentIndex(viewableItems[0].index);
//   };

//   return (
//     <Screen>
//       <FlatList
//         ref={flatListRef}
//         data={sections}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.key}
//         renderItem={({ item }) => <View style={{ width, height }}>{item.content}</View>}
//         onViewableItemsChanged={onViewableItemsChanged}
//         viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
//       />
//       {/* Dots */}
//       <View style={styles.pagination}>
//         {sections.map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.dot,
//               currentIndex === index ? styles.activeDot : styles.inactiveDot,
//             ]}
//           />
//         ))}
//       </View>
//     </Screen>
//   );
// }

// const styles = StyleSheet.create({
//   pagination: {
//     position: "absolute",
//     bottom: 20,
//     flexDirection: "row",
//     alignSelf: "center",
//     gap: 8,
//   },
//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//   },
//   activeDot: {
//     backgroundColor: "#2E7D32",
//   },
//   inactiveDot: {
//     backgroundColor: "#ccc",
//   },
//   card: {
//     borderRadius: 20,
//     padding: 20,
//     margin: 10,
//   },
//   heroCard: { backgroundColor: "#2E7D32", justifyContent: "center", flex: 1 },
//   heroTitle: { fontSize: 28, color: "#fff", fontWeight: "bold", marginBottom: 8 },
//   heroSubtitle: { fontSize: 16, color: "#fff", marginBottom: 16 },
//   heroButtons: { flexDirection: "row", alignItems: "center", marginTop: 10 },
//   getStartedBtn: { backgroundColor: "#fff", padding: 12, borderRadius: 15, marginRight: 10 },
//   getStartedText: { color: "#2E7D32", fontWeight: "600" },
//   featureCard: { backgroundColor: "#fff", justifyContent: "center", flex: 1 },
//   cardTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 12, color: "#111" },
//   howItWorksCard: { backgroundColor: "#8B5E3C", flex: 1, padding: 20 },
//   howItWorksContainer: { flexDirection: "column", gap: 12 },
//   stepCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFF", padding: 12, borderRadius: 12, marginBottom: 10 },
//   stepEmoji: { fontSize: 22, marginRight: 10 },
//   stepText: { fontSize: 16, fontWeight: "600", color: "#374151" },
//   voiceCard: { backgroundColor: "#388E3C", flex: 1, padding: 20 },
//   voiceTitle: { fontSize: 18, fontWeight: "bold", color: "#fff" },
//   voiceSubtitle: { fontSize: 14, color: "#fff", marginTop: 6, marginBottom: 12 },
//   voiceBtn: { backgroundColor: "#fff", borderRadius: 12, paddingVertical: 10, alignItems: "center" },
//   voiceBtnText: { color: "#388E3C", fontWeight: "bold" },
//   finalCTA: { backgroundColor: "#2E7D32", alignItems: "center", justifyContent: "center", flex: 1 },
//   finalText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
// });

// import React, { useRef, useState } from "react";
// import {
//   FlatList,
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   ImageBackground,
//   Alert,
// } from "react-native";

// import FeatureCard from "@/components/features/FeatureCard";
// import VoiceButton from "@/components/features/VoiceButton";
// import ScalePress from "@/components/animations/ScalePress";
// import FadeIn from "@/components/animations/FadeIn";
// import Screen from "@/components/ui/Screen";

// const { width, height } = Dimensions.get("window");

// export default function Landing() {
//   const flatListRef = useRef<FlatList>(null);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const sections = [
//     {
//       key: "hero",
//       content: (
//         <FadeIn>
//           <View style={[styles.card, styles.heroCard]}>
//             <Text style={styles.heroTitle}>Smart Farming 🌾</Text>
//             <Text style={styles.heroSubtitle}>
//               AI-powered crop advisory, weather insights & best market prices.
//             </Text>
//             <View style={styles.heroButtons}>
//               <View style={styles.getStartedBtn}>
//                 <Text style={styles.getStartedText}>Get Started</Text>
//               </View>
//               <VoiceButton />
//             </View>
//           </View>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "features",
//       content: (
//         <FadeIn delay={100}>
//           <View style={[styles.card, styles.featureCard]}>
//             <Text style={styles.cardTitle}>Explore Features</Text>
//             <FeatureCard icon="camera" title="Crop Doctor" desc="Detect disease instantly" />
//             <FeatureCard icon="cloud" title="Weather AI" desc="Smart irrigation planning" />
//             <FeatureCard icon="bulb" title="AI Advisory" desc="Personalized guidance" />
//             <FeatureCard icon="cash" title="Market Prices" desc="Sell at best rates" />
//           </View>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "howItWorks",
//       content: (
//         <FadeIn delay={200}>
//           <ImageBackground
//             style={[styles.card, styles.howItWorksCard]}
//             imageStyle={{ opacity: 0.15 }}
//           >
//             <Text style={styles.cardTitle}>How It Works</Text>

//             <View style={styles.stepCard}>
//               <Text>📸 Upload crop image</Text>
//             </View>
//             <View style={styles.stepCard}>
//               <Text>🤖 AI detects disease</Text>
//             </View>
//             <View style={styles.stepCard}>
//               <Text>🌾 Get solution</Text>
//             </View>
//           </ImageBackground>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "voice",
//       content: (
//         <FadeIn delay={300}>
//           <View style={[styles.card, styles.voiceCard]}>
//             <Text style={styles.voiceTitle}>🎤 Speak & Get Answers</Text>
//             <Text style={styles.voiceSubtitle}>Use voice in Hindi, Punjabi & more.</Text>

//             <View style={styles.voiceBtn}>
//               <Text style={styles.voiceBtnText}>Start Voice Assistant</Text>
//             </View>
//           </View>
//         </FadeIn>
//       ),
//     },
//     {
//       key: "final",
//       content: (
//         <FadeIn delay={400}>
//           <View style={[styles.card, styles.finalCTA]}>
//             <Text style={styles.finalText}>Start Farming Smarter 🚀</Text>
//           </View>
//         </FadeIn>
//       ),
//     },
//   ];

//   // Track current slide
//   const onViewableItemsChanged = ({ viewableItems }: any) => {
//     if (viewableItems.length > 0) {
//       setCurrentIndex(viewableItems[0].index);
//     }
//   };

//   // Scroll safely using index
//   const goToSlide = (index: number) => {
//     flatListRef.current?.scrollToIndex({
//       index,
//       animated: true,
//     });
//   };

//   const nextSlide = () => {
//     if (currentIndex < sections.length - 1) {
//       goToSlide(currentIndex + 1);
//     }
//   };

//   const prevSlide = () => {
//     if (currentIndex > 0) {
//       goToSlide(currentIndex - 1);
//     }
//   };

//   return (
//     <Screen>
//       <FlatList
//         ref={flatListRef}
//         data={sections}
//         horizontal
//         pagingEnabled
//         showsHorizontalScrollIndicator={false}
//         keyExtractor={(item) => item.key}
//         renderItem={({ item }) => (
//           <View style={{ width, height }}>{item.content}</View>
//         )}
//         onViewableItemsChanged={onViewableItemsChanged}
//         viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
//         getItemLayout={(data, index) => ({
//           length: width,
//           offset: width * index,
//           index,
//         })}
//       />

//       {/* Pagination Dots */}
//       <View style={styles.pagination}>
//         {sections.map((_, index) => (
//           <TouchableOpacity key={index} onPress={() => goToSlide(index)}>
//             <View
//               style={[
//                 styles.dot,
//                 currentIndex === index ? styles.activeDot : styles.inactiveDot,
//               ]}
//             />
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* Buttons */}
//       <View style={styles.navButtons}>
//         <TouchableOpacity
//           onPress={prevSlide}
//           disabled={currentIndex === 0}
//           style={[
//             styles.navBtn,
//             currentIndex === 0 && { opacity: 0.3 },
//           ]}
//         >
//           <Text style={styles.navBtnText}>Previous</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={nextSlide}
//           disabled={currentIndex === sections.length - 1}
//           style={[
//             styles.navBtn,
//             currentIndex === sections.length - 1 && { opacity: 0.3 },
//           ]}
//         >
//           <Text style={styles.navBtnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </Screen>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     height: "100%",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   heroCard: { backgroundColor: "#2E7D32" },
//   heroTitle: { fontSize: 28, color: "#fff", fontWeight: "bold" },
//   heroSubtitle: { color: "#fff", marginVertical: 10 },
//   heroButtons: { flexDirection: "row", marginTop: 10 },
//   getStartedBtn: { backgroundColor: "#fff", padding: 10, borderRadius: 10 },
//   getStartedText: { color: "#2E7D32" },

//   featureCard: { backgroundColor: "#fff" },
//   cardTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },

//   howItWorksCard: { backgroundColor: "#8B5E3C" },
//   stepCard: { backgroundColor: "#fff", padding: 10, marginVertical: 5 },

//   voiceCard: { backgroundColor: "#388E3C" },
//   voiceTitle: { color: "#fff", fontSize: 18 },
//   voiceSubtitle: { color: "#fff", marginVertical: 10 },
//   voiceBtn: { backgroundColor: "#fff", padding: 10, borderRadius: 10 },
//   voiceBtnText: { color: "#388E3C" },

//   finalCTA: { backgroundColor: "#2E7D32" },
//   finalText: { color: "#fff", fontSize: 18 },

//   pagination: {
//     position: "absolute",
//     bottom: 90,
//     flexDirection: "row",
//     alignSelf: "center",
//   },

//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     margin: 5,
//   },

//   activeDot: { backgroundColor: "#2E7D32" },
//   inactiveDot: { backgroundColor: "#ccc" },

//   navButtons: {
//     position: "absolute",
//     bottom: 30,
//     width: "100%",
//     flexDirection: "row",
//     justifyContent: "space-around",
//   },

//   navBtn: {
//     backgroundColor: "#2E7D32",
//     paddingHorizontal: 25,
//     paddingVertical: 12,
//     borderRadius: 20,
//   },

//   navBtnText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });