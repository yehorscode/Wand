import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import {
  chooseWand,
  getWand,
  playRandomWandSound,
  subscribeToWandChange,
} from "./swing_detect";

const SELECT_STYLE = {
  borderWidth: 3,
  borderColor: "green",
  // transform: [{ scale: 0.97 }],
};

const PRESSABLE_STYLE =
  "h-40 max-w-40 bg-yellow-300 gap-1 border border-gray-500 rounded-none p-2 items-center active:opacity-50 active:rounded-lg";

export default function WandChooser() {
  const [wand, setWand] = useState(getWand());

  useEffect(() => {
    return subscribeToWandChange(setWand);
  }, []);

  function buttonPress(wand: number) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    chooseWand(wand);
  }

  function randomWandButton() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    playRandomWandSound();
  }
  const shuffleIcon = require("@/assets/images/shuffle.png");

  const w1 = require("@/assets/wands/wand1.jpg");
  const w2 = require("@/assets/wands/wand2.jpg");
  const w3 = require("@/assets/wands/wand3.jpg");
  const w4 = require("@/assets/wands/wand4.jpg");

  return (
    <View className="flex p-1">
      <Text className="dark:text-white opacity-70">Wand: {wand}</Text>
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
            className={PRESSABLE_STYLE}
          >
            <Image
              source={shuffleIcon}
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Random wand</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(1)}
            className={PRESSABLE_STYLE}
            style={[wand === 1 && SELECT_STYLE]}
          >
            <Image
              source={w1}
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand One</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(2)}
            className={PRESSABLE_STYLE}
            style={[wand === 2 && SELECT_STYLE]}
          >
            <Image
              source={w2}
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Two</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(3)}
            className={PRESSABLE_STYLE}
            style={[wand === 3 && SELECT_STYLE]}
          >
            <Image
              source={w3}
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Three</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => buttonPress(4)}
            className={PRESSABLE_STYLE}
            style={[wand === 4 && SELECT_STYLE]}
          >
            <Image
              source={w4}
              style={{ width: 100, height: 100 }}
              contentFit="cover"
            />
            <Text className="">Wand Four</Text>
          </Pressable>
        </View>
      </ScrollView>
      {/* Flex scroll thing end */}
      <Text className="dark:text-white opacity-70">Choose a wand ↑</Text>
    </View>
  );
}
