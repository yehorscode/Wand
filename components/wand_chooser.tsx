import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { Pressable, ScrollView, Text, View } from "react-native";
import { chooseWand, playRandomWandSound } from "./swing_detect";
export default function WandChooser() {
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

  return (
    <View className="flex">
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
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Random wand</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(1)}
            className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-none p-2 items-center active:opacity-80"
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
            onPress={() => buttonPress(3)}
            className="h-40 max-w-40 bg-green-300 border border-gray-500 rounded-none  p-2 items-center active:opacity-80"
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
            onPress={() => buttonPress(4)}
            className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-none  p-2 items-center active:opacity-80"
          >
            <Image
              source="https://placehold.co/100x100.png"
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand One</Text>
          </Pressable>
        </View>
      </ScrollView>
      {/* Flex scroll thing end */}
      <Text className="pl-[7px]">Choose a wand</Text>
    </View>
  );
}
