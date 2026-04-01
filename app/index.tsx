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