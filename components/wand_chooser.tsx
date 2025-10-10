import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function WandChooser() {
  return (
    <View style={{ justifyContent: "flex-end" }}>
      <Text className="">Choose a wand</Text>
      {/* Flex scroll thing start */}
      <View className="flex flex-row flex-wrap justify-center">
        <View className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-lg m-2 p-2 items-center">
          <Image
            source="https://placehold.co/100x100.png"
            style={{ width: 100, height: 100 }}
            contentFit="cover"
          />
          <Text className="">Wand One</Text>
        </View>
        <View className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-lg m-2 p-2 items-center">
          <Image
            source="https://placehold.co/100x100.png"
            style={{ width: 100, height: 100 }}
            contentFit="cover"
          />
          <Text className="">Wand One</Text>
        </View>
        <View className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-lg m-2 p-2 items-center">
          <Image
            source="https://placehold.co/100x100.png"
            style={{ width: 100, height: 100 }}
            contentFit="cover"
          />
          <Text className="">Wand One</Text>
        </View>
        <View className="h-40 max-w-40 bg-yellow-300 border border-gray-500 rounded-lg m-2 p-2 items-center">
          <Image
            source="https://placehold.co/100x100.png"
            style={{ width: 100, height: 100 }}
            contentFit="cover"
          />
          <Text className="">Wand One</Text>
        </View>
      </View>
      {/* Flex scroll thing end */}
    </View>
  );
}
