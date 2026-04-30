// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   ScrollView,
//   Text,
//   View,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   useWindowDimensions,
// } from "react-native";
// import FeatureCard from "@/components/features/FeatureCard";
// import VoiceButton from "@/components/features/VoiceButton";
// import Screen from "@/components/ui/Screen";
// import FadeIn from "@/components/animations/FadeIn";
// import ScalePress from "@/components/animations/ScalePress";
// import { useRouter } from "expo-router";

// const carouselItems = [
//   {
//     key: "disease",
//     title: "Crop Disease Guard",
//     subtitle: "Scan fields, detect early risks, and protect your harvest.",
//     detail: "Smart alerts help farmers act fast with easy advice for healthier crops.",
//     icon: "🌾",
//     leftColor: "#D1FAE5",
//     accent: "#047857",
//   },
//   {
//     key: "weather",
//     title: "Weather-Smart Irrigation",
//     subtitle: "Water only when your crops need it, based on real weather signals.",
//     detail: "Save water, reduce costs, and keep soil moisture balanced for better growth.",
//     icon: "☀️",
//     leftColor: "#FEF3C7",
//     accent: "#B45309",
//   },
//   {
//     key: "market",
//     title: "Smart Market Alerts",
//     subtitle: "Track prices and choose the best time to sell your harvest.",
//     detail: "Farmers get more from every crop with market-ready pricing guidance.",
//     icon: "📈",
//     leftColor: "#DBEAFE",
//     accent: "#1D4ED8",
//   },
// ];

// export default function Landing() {
//   const router = useRouter();
//   const { width } = useWindowDimensions();
//   const slideWidth = Math.min(width - 48, 320);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const carouselRef = useRef<ScrollView>(null);

//   const layoutDirection = useMemo(() => (width > 380 ? "row" : "column"), [width]);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       const nextIndex = (activeIndex + 1) % carouselItems.length;
//       setActiveIndex(nextIndex);
//       carouselRef.current?.scrollTo({
//         x: nextIndex * (slideWidth + 16),
//         animated: true,
//       });
//     }, 4200);

//     return () => clearInterval(timer);
//   }, [activeIndex, slideWidth]);

//   const handleScrollEnd = (event: any) => {
//     const offsetX = event.nativeEvent.contentOffset.x;
//     const nextIndex = Math.round(offsetX / (slideWidth + 16));
//     setActiveIndex(nextIndex);
//   };

//   const handleGetStartedPress = () => {
//     router.push("/login");
//   };

//   const handleSectionPress = (title: string, message: string) => {
//     Alert.alert(title, message);
//   };

//   return (
//     <Screen>
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={[styles.container, { flexGrow: 1 }]}
//       >
//         <FadeIn>
//           <View style={[styles.card, styles.heroCard]}>
//             <Text style={styles.heroTitle}>Welcome to FISD</Text>
//             <Text style={styles.heroSubtitle}>Experience smart farming assistant</Text>
//             <Text style={styles.heroDescription}>
//               Trusted by farmers for crop health, weather-aware irrigation, and market-aware harvesting.
//             </Text>

//             <View style={styles.heroButtons}>
//               <ScalePress>
//                 <TouchableOpacity style={styles.getStartedBtn} onPress={handleGetStartedPress}>
//                   <Text style={styles.getStartedText}>Let&apos;s Start</Text>
//                 </TouchableOpacity>
//               </ScalePress>
//               <VoiceButton />
//             </View>
//           </View>
//         </FadeIn>

//         <FadeIn delay={80}>
//           <View style={[styles.card, styles.featureCard]}>
//             <Text style={styles.cardTitle}>Why farmers love FISD</Text>
//             <Text style={styles.featureDescription}>
//               A simple, scalable, and farmer-centered tool built to make field decisions easier.
//             </Text>
//             <View style={styles.featureGrid}>
//               <View style={styles.miniCard}>
//                 <Text style={styles.miniIcon}>🌱</Text>
//                 <Text style={styles.miniTitle}>Crop care</Text>
//               </View>
//               <View style={styles.miniCard}>
//                 <Text style={styles.miniIcon}>💧</Text>
//                 <Text style={styles.miniTitle}>Water wise</Text>
//               </View>
//               <View style={styles.miniCard}>
//                 <Text style={styles.miniIcon}>💰</Text>
//                 <Text style={styles.miniTitle}>Earn more</Text>
//               </View>
//             </View>
//           </View>
//         </FadeIn>

//         <FadeIn delay={160}>
//           <View style={[styles.card, styles.carouselSection]}>
//             <Text style={styles.cardTitle}>Farm insights carousel</Text>
//             <Text style={styles.carouselDescription}>
//               Swipe through quick farm alerts that move automatically left and right.
//             </Text>

//             <ScrollView
//               ref={carouselRef}
//               horizontal
//               snapToInterval={slideWidth + 16}
//               decelerationRate="fast"
//               snapToAlignment="center"
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.carouselScroll}
//               onMomentumScrollEnd={handleScrollEnd}
//             >
//               {carouselItems.map((item) => (
//                 <View key={item.key} style={[styles.slideCard, { width: slideWidth }]}> 
//                   <View style={[styles.slideContent, { flexDirection: layoutDirection, backgroundColor: item.leftColor }]}> 
//                     <View style={[styles.slideImage, { backgroundColor: item.accent }]}> 
//                       <Text style={styles.slideIcon}>{item.icon}</Text>
//                     </View>

//                     <View style={styles.slideTextContainer}>
//                       <Text style={styles.slideTitle}>{item.title}</Text>
//                       <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
//                       <Text style={styles.slideDetail}>{item.detail}</Text>
//                     </View>
//                   </View>
//                 </View>
//               ))}
//             </ScrollView>

//             <View style={styles.dotsRow}>
//               {carouselItems.map((_, index) => (
//                 <View key={index} style={[styles.dot, activeIndex === index && styles.dotActive]} />
//               ))}
//             </View>
//           </View>
//         </FadeIn>

//         <FadeIn delay={240}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 handleSectionPress(
//                   "Your farming partner",
//                   "FISD is built for your farm with simple actions and easy harvest advice."
//                 )
//               }
//             >
//               <View style={[styles.card, styles.voiceCard]}> 
//                 <Text style={styles.cardTitle}>Voice assistant ready</Text>
//                 <Text style={styles.voiceSubtitle}>
//                   Speak in your language and get fast farm advice on the go.
//                 </Text>
//                 <View style={styles.voiceBtn}>
//                   <Text style={styles.voiceBtnText}>Start voice assistant</Text>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         <FadeIn delay={320}>
//           <ScalePress>
//             <TouchableOpacity onPress={handleGetStartedPress}>
//               <View style={[styles.card, styles.finalCTA]}>
//                 <Text style={styles.finalText}>Let&apos;s Start Farming</Text>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         <FadeIn delay={360}>
//           <ScalePress>
//             <TouchableOpacity onPress={() => router.push("/about")}> 
//               <View style={[styles.card, styles.about]}>
//                 <Text style={styles.aboutText}>Learn more about the app</Text>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       </ScrollView>
//     </Screen>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 30,
//     backgroundColor: "#F7F9F3",
//   },
//   card: {
//     borderRadius: 24,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 12,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 6,
//   },
//   heroCard: {
//     backgroundColor: "#1F7A3A",
//   },
//   heroTitle: {
//     fontSize: 30,
//     color: "#fff",
//     fontWeight: "800",
//     marginBottom: 10,
//   },
//   heroSubtitle: {
//     fontSize: 18,
//     color: "#E6F4EA",
//     fontWeight: "600",
//     marginBottom: 12,
//   },
//   heroDescription: {
//     fontSize: 15,
//     lineHeight: 24,
//     color: "#DFF3E1",
//     marginBottom: 20,
//   },
//   heroButtons: {
//     flexDirection: "row",
//     alignItems: "center",
//     flexWrap: "wrap",
//   },
//   getStartedBtn: {
//     backgroundColor: "#fff",
//     paddingVertical: 14,
//     paddingHorizontal: 24,
//     borderRadius: 16,
//     marginRight: 12,
//     marginBottom: 8,
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 4,
//   },
//   getStartedText: {
//     color: "#1F7A3A",
//     fontWeight: "700",
//     fontSize: 15,
//   },
//   featureCard: {
//     backgroundColor: "#fff",
//   },
//   cardTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     marginBottom: 10,
//     color: "#111827",
//   },
//   featureDescription: {
//     fontSize: 15,
//     color: "#4B5563",
//     marginBottom: 16,
//     lineHeight: 22,
//   },
//   featureGrid: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     flexWrap: "wrap",
//   },
//   miniCard: {
//     width: "30%",
//     minWidth: 90,
//     backgroundColor: "#F3F4F6",
//     borderRadius: 16,
//     padding: 14,
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   miniIcon: {
//     fontSize: 24,
//     marginBottom: 8,
//   },
//   miniTitle: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: "#111827",
//     textAlign: "center",
//   },
//   carouselSection: {
//     backgroundColor: "#F9FFF7",
//   },
//   carouselDescription: {
//     fontSize: 15,
//     color: "#4B5563",
//     marginBottom: 16,
//     lineHeight: 22,
//   },
//   carouselScroll: {
//     paddingVertical: 8,
//   },
//   slideCard: {
//     marginRight: 16,
//     borderRadius: 22,
//     padding: 16,
//     backgroundColor: "#fff",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 4,
//   },
//   slideContent: {
//     borderRadius: 18,
//     padding: 18,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   slideImage: {
//     width: 90,
//     height: 90,
//     borderRadius: 20,
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 14,
//     marginRight: 16,
//   },
//   slideIcon: {
//     fontSize: 34,
//   },
//   slideTextContainer: {
//     flex: 1,
//   },
//   slideTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 8,
//   },
//   slideSubtitle: {
//     fontSize: 15,
//     color: "#374151",
//     marginBottom: 8,
//     lineHeight: 22,
//   },
//   slideDetail: {
//     fontSize: 14,
//     color: "#4B5563",
//     lineHeight: 20,
//   },
//   dotsRow: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 12,
//   },
//   dot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: "#D1D5DB",
//     marginHorizontal: 4,
//   },
//   dotActive: {
//     backgroundColor: "#1F7A3A",
//   },
//   voiceCard: {
//     backgroundColor: "#1F7A3A",
//     padding: 20,
//   },
//   voiceSubtitle: {
//     fontSize: 15,
//     color: "#E6F4EA",
//     marginTop: 10,
//     marginBottom: 16,
//     lineHeight: 22,
//   },
//   voiceBtn: {
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     paddingVertical: 14,
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 4,
//   },
//   voiceBtnText: {
//     color: "#1F7A3A",
//     fontWeight: "700",
//   },
//   finalCTA: {
//     backgroundColor: "#166534",
//     alignItems: "center",
//     paddingVertical: 18,
//   },
//   finalText: {
//     color: "#fff",
//     fontSize: 17,
//     fontWeight: "700",
//   },
//   about: {
//     backgroundColor: "#184D47",
//     alignItems: "center",
//     paddingVertical: 20,
//   },
//   aboutText: {
//     color: "#F8F7FF",
//     fontSize: 16,
//     fontWeight: "700",
//   },
// });



import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  Animated,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const carouselData = [
  {
    id: "1",
    title: "Crop Health AI",
    desc: "Detect crop diseases instantly",
    image: "https://cdn-icons-png.flaticon.com/512/2909/2909767.png",
  },
  {
    id: "2",
    title: "Weather Smart Advice",
    desc: "Plan irrigation with weather insights",
    image: "https://cdn-icons-png.flaticon.com/512/1163/1163661.png",
  },
  {
    id: "3",
    title: "Market Prices",
    desc: "Sell crops at best mandi rates",
    image: "https://cdn-icons-png.flaticon.com/512/2331/2331970.png",
  },
  {
    id: "4",
    title: "How its work",
    desc: "Sell crops at best mandi rates",
    image: "https://cdn-icons-png.flaticon.com/512/2331/2331970.png",
  },
];

export default function Landing() {
  const router = useRouter();

  const flatListRef = useRef<any>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // ✅ AUTO REVERSE + PAUSE
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      let nextIndex = index + direction;

      if (nextIndex >= carouselData.length) {
        setDirection(-1);
        nextIndex = index - 1;
      } else if (nextIndex < 0) {
        setDirection(1);
        nextIndex = index + 1;
      }

      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });

      setIndex(nextIndex);
    }, 2500);

    return () => clearInterval(interval);
  }, [index, direction, isPaused]);

  // ✅ MOMENTUM SYNC (manual swipe)
  const onMomentumScrollEnd = (e: any) => {
    const newIndex = Math.round(
      e.nativeEvent.contentOffset.x / width
    );
    setIndex(newIndex);
  };

  // ✅ PARALLAX CARD
  const renderItem = ({ item, index: i }: any) => {
    const inputRange = [
      (i - 1) * width,
      i * width,
      (i + 1) * width,
    ];

    const translateX = scrollX.interpolate({
      inputRange,
      outputRange: [-40, 0, 40],
      extrapolate: "clamp",
    });

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: "clamp",
    });

    return (
      <View style={{ width }}>
        <Animated.View
          style={[
            styles.card,
            {
              transform: [{ scale }],
            },
          ]}
        >
          {/* IMAGE AREA */}
          <Animated.Image
            source={{ uri: item.image }}
            style={[
              styles.image,
              { transform: [{ translateX }] },
            ]}
          />

          {/* BOTTOM FIXED CARD */}
          <View style={styles.clusterDescCard}>
            <Text style={styles.clusterTitle}>
              {carouselData[index]?.title}
            </Text>
            <Text style={styles.clusterDesc}>
              {carouselData[index]?.desc}
            </Text>
          </View>
        </Animated.View>
      </View>
    );

    // return (
    //   <View style={{ width }}>
    //     <Animated.View
    //       style={[
    //         styles.card,
    //         {
    //           transform: [{ scale }],
    //         },
    //       ]}
    //     >
    //       <Animated.Image
    //         source={{ uri: item.image }}
    //         style={[
    //           styles.image,
    //           { transform: [{ translateX }] },
    //         ]}
    //       />
    //       <View style={styles.clusterDescCard}>
    //         <Text style={styles.clusterTitle}>
    //           {carouselData[index]?.title}
    //         </Text>
    //         <Text style={styles.clusterDesc}>
    //           {carouselData[index]?.desc}
    //         </Text>
    //       </View>
    //     </Animated.View>
    //   </View>
    // );
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to FISD</Text>
        <Text style={styles.subtitle}>
          Experience smart farming assistant powered by AI
        </Text>
      </View>

      {/* CAROUSEL */}
      <Animated.FlatList
        ref={flatListRef}
        data={carouselData}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        onMomentumScrollEnd={onMomentumScrollEnd}

        // ✅ Pause on touch
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}

        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />

      {/* DOTS */}
      <View style={styles.dots}>
        {carouselData.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { opacity: i === index ? 1 : 0.3 },
            ]}
          />
        ))}
      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.buttonText}>Let’s Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F8E9",
    justifyContent: "space-between",
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  subtitle: {
    fontSize: 16,
    color: "#4E944F",
    marginTop: 8,
  },

  // card: {
  //   width: width * 0.8,
  //   height: width * 1.4,
  //   alignSelf: "center",
  //   backgroundColor: "#fff",
  //   borderRadius: 20,
  //   padding: 20,
  //   alignItems: "center",
  //   elevation: 6,
  // },

  card: {
    width: width * 0.8,
    height: width * 1.4,
    alignSelf: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between", // ✅ KEY FIX
    elevation: 6,
  },

  // image: {
  //   width: 200,
  //   height: 200,
  //   marginTop: 20,
  // },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  cardDesc: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
    marginTop: 5,
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#2E7D32",
    marginHorizontal: 5,
  },

  button: {
    backgroundColor: "#2E7D32",
    margin: 20,
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  // clusterDescCard: {
  //   backgroundColor: "#F1F8E9",
  //   padding: 16,
  //   borderRadius: 16,
  //   marginBottom: 20, 
  //   alignItems: "center",
  //   elevation: 4,
  //   marginTop: 200,
  // },
  clusterDescCard: {
    backgroundColor: "#F1F8E9",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    width: "100%",
    marginBottom: 10, // ✅ consistent bottom spacing
    elevation: 4,
  },

  clusterTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  clusterDesc: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginTop: 5,
  },
});



//





// import React from "react";
// import {
//   ScrollView,
//   Text,
//   View,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ImageBackground,
//   Button
// } from "react-native";
// import FeatureCard from "@/components/features/FeatureCard";
// import VoiceButton from "@/components/features/VoiceButton";
// import Screen from "@/components/ui/Screen";
// import FadeIn from "@/components/animations/FadeIn";
// import ScalePress from "@/components/animations/ScalePress";
// import { useRouter } from "expo-router";
// import { useLocalization } from '@/localization/LocalizationProvider';

// export default function Landing() {
//   const router = useRouter();
//   const { t } = useLocalization();

//   const handleSectionPress = (title: string, message: string) => {
//     Alert.alert(title, message);
//   };

//   const handleGetStartedPress = () => {
//   router.push('/login');
// };

//   return (
//     <Screen>
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={[styles.container, { flexGrow: 1 }]}
//       >
//         {/* HERO CARD */}
//         <FadeIn>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 handleSectionPress(
//                     t('landing.smartFarming'),
//                     t('landing.heroSubtitle')
//                   )
//                 }
//               >
//                 <View style={[styles.card, styles.heroCard]}>
//                   <Text style={styles.heroTitle}>{t('landing.smartFarming')}</Text>
//                   <Text style={styles.heroSubtitle}>
//                     {t('landing.heroSubtitle')}
//                   </Text>

//                   <View style={styles.heroButtons}>
//                     <ScalePress>
//                       <View style={styles.getStartedBtn}>
//                         <TouchableOpacity
//                           onPress={(e) => {
//                             e.stopPropagation();
//                             handleGetStartedPress();
//                           }}
//                         >
//                           <Text style={styles.getStartedText}>{t('landing.getStarted')}</Text>
//                         </TouchableOpacity>
//                       </View>
//                     </ScalePress>

//                     <VoiceButton />
//                   </View>
//                 </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         {/* FEATURES CARD */}
//         <FadeIn delay={100}>
//           <View style={[styles.card, styles.featureCard]}>
//             <Text style={styles.cardTitle}>{t('landing.exploreFeatures')}</Text>
//             <ScalePress>
//               <View style={[styles.card, styles.featureCard]}>
//                 <FeatureCard
//                   icon="camera"
//                   title={t('landing.cropDoctor')}
//                   desc={t('landing.detectDisease')}
//                 />
//               </View>
//             </ScalePress>

//             <ScalePress>
//               <View style={[styles.card, styles.featureCard]}>
//                 <FeatureCard
//                   icon="cloud"
//                   title={t('landing.weatherAI')}
//                   desc={t('landing.smartIrrigation')}
//                 />
//               </View>
//             </ScalePress>
//             <ScalePress>
//               <View style={[styles.card, styles.featureCard]}>
//                 <FeatureCard
//                   icon="bulb"
//                   title={t('landing.aiAdvisory')}
//                   desc={t('landing.personalizedGuidance')}
//                 />
//               </View>
//             </ScalePress>
//             <ScalePress>
//               <View style={[styles.card, styles.featureCard]}>
//                 <FeatureCard
//                   icon="cash"
//                   title={t('landing.marketPricesFeature')}
//                   desc={t('landing.sellBestRates')}
//                 />
//               </View>
//             </ScalePress>
//           </View>
//         </FadeIn>

//         {/* HOW IT WORKS CARD - Updated */}
//         <FadeIn delay={200}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 handleSectionPress(
//                   t('landing.howItWorks'),
//                   t('landing.heroSubtitle')
//                 )
//               }
//             >
//               <ImageBackground
//                 // source={require("@/assets/images/react-logo@2x.png.jpg")} // your crop/field image
//                 style={[styles.card, styles.howItWorksCard]}
//                 imageStyle={{ borderRadius: 20, opacity: 0.15 }}
//               >
//                 <Text style={styles.cardTitle}>{t('landing.howItWorks')}</Text>

//                 <View style={styles.howItWorksContainer}>
//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>📸</Text>
//                     <Text style={styles.stepText}>{t('landing.uploadCropImage')}</Text>
//                   </View>

//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>🤖</Text>
//                     <Text style={styles.stepText}>{t('landing.aiDetectsDisease')}</Text>
//                   </View>

//                   <View style={styles.stepCard}>
//                     <Text style={styles.stepEmoji}>🌾</Text>
//                     <Text style={styles.stepText}>{t('landing.getInstantSolution')}</Text>
//                   </View>
//                 </View>
//               </ImageBackground>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         {/* VOICE CTA CARD */}
//         <FadeIn delay={300}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 handleSectionPress(
//                   "Voice Assistant",
//                   "Use voice commands in Hindi, Punjabi and more languages to get farming advice instantly!"
//                 )
//               }
//             >
//               <View style={[styles.card, styles.voiceCard]}>
//                 <Text style={styles.cardTitle}>{t('landing.speakGetAnswers')}</Text>
//                 <Text style={styles.voiceSubtitle}>
//                   {t('landing.useVoiceHindiPunjabi')}
//                 </Text>

//                 <ScalePress>
//                   <View style={styles.voiceBtn}>
//                     <Text style={styles.voiceBtnText}>{t('landing.startVoiceAssistant')}</Text>
//                   </View>
//                 </ScalePress>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         {/* FINAL CTA */}
//         <FadeIn delay={400}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//                 handleSectionPress(
//                   t('landing.startFarmingSmarter'),
//                   t('landing.heroSubtitle')
//                 )
//               }
//             >
//               <View style={[styles.card, styles.finalCTA]}>
//                 <Text style={styles.finalText}>{t('landing.startFarmingSmarter')}</Text>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>

//         {/* About APP */}
//          <FadeIn delay={400}>
//           <ScalePress>
//             <TouchableOpacity
//               onPress={() =>
//               router.navigate('/about')
//               }
//             >
//               <View style={[styles.card, styles.about]}>
//                 <Text style={styles.aboutText}>{t('landing.aboutOurApp')}</Text>
//               </View>
//             </TouchableOpacity>
//           </ScalePress>
//         </FadeIn>
//       </ScrollView>
//     </Screen>
//   );
// }

// Updated Styles
// const styles = StyleSheet.create({
//   container: {
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 30,
//     backgroundColor: "#F9FAFB",
//   },
//   card: {
//     borderRadius: 20,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: "#000",
//     shadowOpacity: 0.15,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 5 },
//     elevation: 6,
//   },
//   heroCard: {
//     backgroundColor: "#2E7D32",
//   },
//   heroTitle: {
//     fontSize: 28,
//     color: "#fff",
//     fontWeight: "bold",
//     marginBottom: 8,
//   },
//   heroSubtitle: {
//     fontSize: 16,
//     color: "#fff",
//     marginBottom: 16,
//   },
//   heroButtons: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 10,
//   },
//   getStartedBtn: {
//     backgroundColor: "#fff",
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 15,
//     marginRight: 10,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 4,
//   },
//   getStartedText: {
//     color: "#2E7D32",
//     fontWeight: "600",
//   },
//   featureCard: {
//     backgroundColor: "#fff",
//   },
//   cardTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 12,
//     color: "#111",
//   },
//   featureGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   // Updated HOW IT WORKS
//   howItWorksCard: {
//     backgroundColor: "#8B5E3C", // earthy brown base
//     padding: 20,
//   },
//   howItWorksContainer: {
//     flexDirection: "column",
//     gap: 12,
//   },
//   stepCard: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FFF",
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderRadius: 12,
//     marginBottom: 10,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   stepEmoji: {
//     fontSize: 22,
//     marginRight: 10,
//   },
//   stepText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#374151",
//   },
//   voiceCard: {
//     backgroundColor: "#388E3C",
//     padding: 20,
//   },
//   voiceTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#fff",
//   },
//   voiceSubtitle: {
//     fontSize: 14,
//     color: "#fff",
//     marginTop: 6,
//     marginBottom: 12,
//   },
//   voiceBtn: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     paddingVertical: 10,
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 4,
//   },
//   voiceBtnText: {
//     color: "#388E3C",
//     fontWeight: "bold",
//   },
//   finalCTA: {
//     backgroundColor: "#2E7D32",
//     alignItems: "center",
//     paddingVertical: 20,
//   },
//   finalText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   about: {
//     backgroundColor: "rgb(105, 59, 23)",
//     alignItems: "center",
//     paddingVertical: 20,
//   },
//   aboutText:{
//     // color: "rgb(236, 165, 41)",
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   }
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

