import { View, Text, Button } from "react-native";
import { useState } from "react";

export default function Likes(){
    const [likes, setLikes] = useState(0)

    return(
        <View style={{flexDirection: 'row', gap:15}}>
            <Text>❤️ {likes}</Text>
            <Button title="Like" onPress={() => setLikes(likes + 1)}/>
        </View>
    )
}
