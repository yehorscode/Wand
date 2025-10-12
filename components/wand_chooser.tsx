import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { chooseWand, getWand, playRandomWandSound } from "./swing_detect";
export default function WandChooser() {
  const [wand, setWand] = useState(getWand());
  useEffect(() => {
    const interval = setInterval(() => {
      setWand(getWand());
    }, 100);

    return () => clearInterval(interval);
  }, []);

  function buttonPress(wand: number) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    console.log("Selected wand: " + wand);
    chooseWand(wand);
  }

  function randomWandButton() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    playRandomWandSound();
  }

  const selectStyle = {
    borderWidth: 4,
    borderColor: "green",
    transform: [{ scale: 0.95 }], // move the card up slightly
  };
  return (
    <View className="flex">
      <Text>Wand: {wand}</Text>
      {/* Flex scroll thing start */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={true}
        contentContainerStyle={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 1,
        }}
      >
        <View className=" flex-row items-center">
          <Pressable
            accessibilityRole="button"
            onPress={() => randomWandButton()}
            className="h-40 max-w-40 bg-blue-300 border border-gray-500 rounded-none p-2 items-center active:opacity-80"
          >
            <Image
              source="https://hc-cdn.hel1.your-objectstorage.com/s/v3/83b9d31d0220f70a07d260ec190b65ec1efdf162_image.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Random wand</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(1)}
            className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-none p-2 items-center active:opacity-80"
            style={[wand === 1 && selectStyle]}
          >
            <Image
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand One</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(2)}
            className="h-40 max-w-40 bg-red-300 border border-gray-500 rounded-none  p-2 items-center active:opacity-80"
            style={[wand === 2 && selectStyle]}
          >
            <Image
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Two</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(3)}
            className="h-40 max-w-40 bg-green-300 border border-gray-500 rounded-none  p-2 items-center active:opacity-80"
            style={[wand === 3 && selectStyle]}
          >
            <Image
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Three</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(4)}
            className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-none  p-2 items-center active:opacity-80"
            style={[wand === 4 && selectStyle]}
          >
            <Image
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Four</Text>
          </Pressable>
        </View>
      </ScrollView>
      {/* Flex scroll thing end */}
      <Text className="pl-[7px]">Choose a wand</Text>
    </View>
  );
}
