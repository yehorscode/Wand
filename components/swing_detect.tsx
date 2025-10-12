import { useAudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";
import { DeviceMotion } from "expo-sensors";
import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";

let currentWand = 1;
let externalPlayRandom: null | (() => void) = null;
let wandListeners: Set<(wand: number) => void> = new Set();
const THRESHOLD = 5.0;
const MIN_DURATION_MS = 500;
const MIN_INTERVAL_MS = 500;

export function chooseWand(wandNum: number) {
  currentWand = wandNum;
  wandListeners.forEach((listener) => listener(wandNum));
}

export function subscribeToWandChange(listener: (wand: number) => void) {
  wandListeners.add(listener);
  return () => {
    wandListeners.delete(listener);
  };
}

export function getWand() {
  return currentWand;
}

export function playRandomWandSound() {
  if (externalPlayRandom) {
    externalPlayRandom();
  } else
    console.log(
      "playRandomWandSound() called but ForwardSwingDetector is not mounted yet.",
    );
}

export default function ForwardSwingDetector() {
  const p1 = useAudioPlayer(require("@/assets/sounds/wand-default.mp3"));
  const p2 = useAudioPlayer(require("@/assets/sounds/wand_two.m4a"));
  const p3 = useAudioPlayer(require("@/assets/sounds/wand_three.mp3"));
  const p4 = useAudioPlayer(require("@/assets/sounds/wand_four.mp3"));
  const p5 = useAudioPlayer(require("@/assets/sounds/wand_five.mp3"));
  const players = useMemo(() => [p1, p2, p3, p4, p5], [p1, p2, p3, p4, p5]);
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });
  const [isForwardSwinging, setIsForwardSwinging] = useState(false);
  const [canSwing, setCanSwing] = useState(true);
  const prevZRef = useRef(0);
  const confettiRef = useRef<any>(null);

  function playSound(soundNum: number) {
    if (!canSwing) return;
    setIsForwardSwinging(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

    const clamped = Math.max(1, Math.min(players.length, soundNum));
    const player = players[clamped - 1];
    player?.seekTo(0).then(() => player.play());

    if (confettiRef.current) {
      confettiRef.current.start();
    }

    setTimeout(() => setIsForwardSwinging(false), MIN_DURATION_MS);
    setCanSwing(false);
    setTimeout(() => setCanSwing(true), MIN_INTERVAL_MS);
  }

  useEffect(() => {
    DeviceMotion.setUpdateInterval(16);
    const subscription = DeviceMotion.addListener((motionData) => {
      const accel = motionData.acceleration || { x: 0, y: 0, z: 0 };
      setData(accel);
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!canSwing) return;

    const { z } = data;
    const prevZ = prevZRef.current;
    prevZRef.current = z;

    if (z > THRESHOLD && z > prevZ + 1.0) {
      console.log("Forward swing detected! Z:", z);
      playSound(getWand());
    }
  }, [data, canSwing]);

  function playSelectedSound() {
    playSound(getWand());
  }

  useEffect(() => {
    externalPlayRandom = () => {
      const randomWand = Math.floor(Math.random() * players.length) + 1;
      chooseWand(randomWand);
      playSound(randomWand);
    };
    return () => {
      externalPlayRandom = null;
    };
  }, [players.length, canSwing]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: canSwing ? "#EF5C5C" : "#69da69",
      }}
      className=""
    >
      <Pressable
        onPress={() => playSelectedSound()}
        className="bg-purple-400 h-full w-full text-center items-center opacity-40 justify-center"
      >
        <Text className="p-3 text-white text-2xl">Cast spell (click)</Text>
      </Pressable>

      <View
        style={{ position: "absolute", bottom: 0 }}
        className="dark:bg-black bg-white w-full opacity-80 p-1"
      >
        <Text className="dark:text-white">
          Z-Acceleration: {data.z.toFixed(2)} m/s²
        </Text>
        <Text className="dark:text-white">
          Forward Swinging: {isForwardSwinging ? "Yes!" : "No"}
        </Text>
      </View>
      <ConfettiCannon
        ref={confettiRef}
        count={100}
        origin={{ x: 500, y: 100 }}
        autoStart={false}
        colors={["yellow", "gold", "#EC8129", "#ECE728"]}
        fadeOut={true}
        fallSpeed={2000}
        explosionSpeed={1}
      />
    </View>
  );
}
