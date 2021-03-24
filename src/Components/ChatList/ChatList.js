import React, { useState } from 'react'
import { View, Text, FlatList } from 'react-native'

// Import Constanst
import { RFValue, } from '../../Utils/constants'

// Import Styles
import { ChatListS } from '../../styles/components/chatListS'

const ChatList = ({data}) => {

    console.log(data)

    const chat = [
        {
            id: 1,
            title: 'Yo',
            message: 'Hola asdasd ad asdasd asdadad asd ada da',
            date: new Date().getHours(),
            user: 1
        },
        {
            id: 2,
            title: 'Soporte',
            message: 'que tal sadadasdasdasdasdadasda',
            date: new Date().getHours(),
            user: 2
        },
        {
            id: 3,
            title: 'Yo',
            message: 'Bien',
            date: new Date().getHours(),
            user: 1
        },
        {
            id: 4,
            title: 'Soporte',
            message: 'y tuasdadadad a',
            date: new Date().getHours(),
            user: 2
        }
    ]


   // const pushMessage = () => chat.push(message)

    const message = ({ item }) => {

        // const [ message, setMessage ] = useState({})

        // const newMessage = (message) => setMessage(message)

        // message != null ? pushMessage() : ''

        return (
            <View style={ChatListS.container}>
                <View style={item.user != 1 ? ChatListS.messageClient : ChatListS.messageSupport}>
                    <View style={{alignSelf:'flex-start'}}>
                        <Text style={{ fontSize: RFValue(10) }}>{item.title}</Text>
                    </View>

                    <View style={{width:'70%'}}>
                        <Text style={ChatListS.titleDescription}>{item.message}</Text>
                        <Text style={ChatListS.time}>{item.date}</Text>
                    </View>
                </View>
            </View>
        )
    }

    return (
        <FlatList
            keyExtractor={(_, i) => i}
            data={chat}
            renderItem={(item) => message(item)}
        />
    )
}


export default ChatList