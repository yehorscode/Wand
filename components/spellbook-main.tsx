import { ImageBackground, Text, View } from "react-native";
import { WebView } from "react-native-webview";

export default function SpellBookMain() {
  const backgroundImage = require("@/assets/images/purppbg.jpg");
  return (
    <ImageBackground
      source={backgroundImage}
      className="pt-10 h-full w-full"
      resizeMode="cover"
    >
      <View className="bg-black/70 p-5 m-5 rounded-2xl">
        <Text className="text-white text-2xl font-bold">Spell Book</Text>
        <View className="mt-5 h-full">
          <WebView
            source={{ uri: "https://magic-spells.fandom.com/wiki/List_of_Spells" }}
            style={{ flex: 1 }}
          />
        </View>
      </View>
    </ImageBackground>
  );
}
