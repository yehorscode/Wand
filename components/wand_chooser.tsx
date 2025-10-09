import { Text, View } from "react-native"


export default function WandChooser() {
    return (
        <View
        style={{ justifyContent: "flex-end"}}>
            <Text className="">Choose a wand</Text>
            <View>
                <></>
                <Text className="bg-red-500">Wand 1</Text>
            </View>
        </View>
    )
}