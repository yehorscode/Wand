import { Button } from "@react-navigation/elements";
import { useAudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";
import { DeviceMotion } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";

export default function ForwardSwingDetector() {
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });
  const [isForwardSwinging, setIsForwardSwinging] = useState(false);
  const [bgcolor, setbgcolor] = useState("#da6969ff");
  const prevZRef = useRef(0);
  const threshold = 5.0;
  const minDuration = 500;
  const soundNumRef = useRef(0);
  const minInterval = 2000;
  const [canSwing, setCanSwing] = useState(true);

  const sound1 = useAudioPlayer(require("../assets/sounds/wand-default.mp3"));
  const sound2 = useAudioPlayer(require("../assets/sounds/wand_two.m4a"));
  const sound3 = useAudioPlayer(require("@/assets/sounds/wand_three.mp3"));
  const sound4 = useAudioPlayer(require("@/assets/sounds/wand_four.mp3"));
  const sound5 = useAudioPlayer(require("@/assets/sounds/wand_five.mp3"));
  const players = [sound1, sound2, sound3, sound4, sound5];

  useEffect(() => {
    DeviceMotion.requestPermissionsAsync().then(({ status }) => {
      if (status !== "granted") {
        console.log("Motion permission denied");
        return;
      }
    });

    DeviceMotion.setUpdateInterval(16);
    const subscription = DeviceMotion.addListener((motionData) => {
      const accel = motionData.acceleration || { x: 0, y: 0, z: 0 };
      setData(accel);
    });

    return () => subscription.remove();
  }, []);

  function nextSound() {
    if (soundNumRef.current >= players.length - 1) {
      soundNumRef.current = 0;
    } else {
      soundNumRef.current += 1;
    }
  }
  function playNextSound() {
    if (!canSwing) return;
    setIsForwardSwinging(true);
    setbgcolor("#69da69ff");
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

    const player = players[soundNumRef.current];
    player.seekTo(0).then(() => {
      player.play();
    });

    setTimeout(() => {
      setIsForwardSwinging(false);
      setbgcolor("#da6969ff");
    }, minDuration);
    nextSound();
    setCanSwing(false);
    setTimeout(() => setCanSwing(true), minInterval);
  }
  useEffect(() => {
    if (!canSwing) return;

    const { z } = data;
    const prevZ = prevZRef.current;
    prevZRef.current = z;

    if (z > threshold && z > prevZ + 1.0) {
      console.log("Forward swing detected! Z:", z);
      playNextSound();
    }
  }, [data, canSwing]);

  function playSound(soundNum: number) {
    if (canSwing) {
      const player = players[soundNum];

      player.seekTo(0).then(() => {
        player.play();
      });
    } else {
      return;
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: bgcolor,
      }}
    >
      <Text>Z-Acceleration: {data.z.toFixed(2)} m/s² (linear, no gravity)</Text>
      <Text>Forward Swinging: {isForwardSwinging ? "Yes!" : "No"}</Text>
      <Button onPress={() => playNextSound()}>Click me please</Button>
    </View>
  );
}
