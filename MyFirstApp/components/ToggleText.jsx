import { View,Text,Button } from "react-native";
import { useState } from "react";

export default function ToggleText(){
    const [ text, setText ] = useState(false)

    return(
        <View>
            {text && <Text>"Не знаю что написать"</Text>}
            <Button title={text ? "Скрыть": "Показать"} onPress={() => setText(!text)}/>
            {/* {text && <Text>"Не знаю что написать"</Text>} */}
        </View>
    )
}