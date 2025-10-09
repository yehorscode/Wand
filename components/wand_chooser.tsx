import { Button } from "@react-navigation/elements"
import { Text, View } from "react-native"


export default function WandChooser() {
    return (
        <View
        style={{ justifyContent: "flex-end"}}>
            <Text>Choose a wand</Text>
            <View>
                <Button>Wand 1</Button>
            </View>
        </View>
    )
}