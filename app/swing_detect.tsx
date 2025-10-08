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

    useEffect(() => {
        const { z } = data;
        const prevZ = prevZRef.current;
        prevZRef.current = z;

        if (z > threshold && z > prevZ + 1.0) {
            setIsForwardSwinging(true);
            console.log("Forward swing detected! Z:", z);
            setbgcolor("#69da69ff");
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

            setTimeout(() => {
                setIsForwardSwinging(false);
                setbgcolor("#da6969ff");
            }, minDuration);
        }
    }, [data]);

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: bgcolor,
            }}
        >
            <Text>
                Z-Acceleration: {data.z.toFixed(2)} m/s² (linear, no gravity)
            </Text>
            <Text>Forward Swinging: {isForwardSwinging ? "Yes!" : "No"}</Text>
        </View>
    );
}
