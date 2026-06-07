import { View,Text,Button } from "react-native";
import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0)

    function Count(newCount){
        if(count + newCount < 0){
            return
        }

        setCount(count + newCount)
    }

    return(
        <View style={{flexDirection: 'row'}}>
            <Text>{count}</Text>
            <Button title="+1"onPress={() => Count(+1)}/>
            <Button title="-1" onPress={() => Count(-1)}/>
        </View>
    )
}