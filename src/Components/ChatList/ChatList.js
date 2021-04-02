import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, Image } from 'react-native'

// Import Constanst
import { RFValue, } from '../../Utils/constants'

// Import Styles
import { ChatListS } from '../../styles/components/chatListS'

const ChatList = ({ isNewMessage }) => {

    const [chats, setChats] = useState([
        {
            id: 1,
            title: 'Yo',
            message: 'Hola asdasd ad asdasd asdadad asd ada da',
            date: new Date().getHours(),
            isImage: '',
            documentName: '',
            user: 1
        },
        {
            id: 2,
            title: 'Soporte',
            message: 'que tal sadadasdasdasdasdadasda',
            date: new Date().getHours(),
            isImage: '',
            documentName: '',
            user: 2
        },
        {
            id: 3,
            title: 'Yo',
            message: 'Bien',
            date: new Date().getHours(),
            isImage: '',
            documentName: '',
            user: 1
        },
        {
            id: 4,
            title: 'Soporte',
            message: 'y tuasdadadad a',
            date: new Date().getHours(),
            isImage: '',
            documentName: '',
            user: 2
        }
    ])


    useEffect(() => {
        const newMessage = {
            id: 5,
            title: 'Yo',
            message: isNewMessage.message,
            date: new Date().getHours(),
            isImage: isNewMessage.uriImage,
            documentName: isNewMessage.documentName,
            user: 1
        }

        isNewMessage.message != '' || isNewMessage.uriImage != '' ? setChats([...chats, newMessage]) : console.log('escriba algo que enviar')

    }, [isNewMessage])

    const message = ({ item }) => {

        return (
            <>
                {item.isImage !== '' &&
                    <View style={ChatListS.container}>
                        <View style={item.user != 1 ? ChatListS.messageClient : ChatListS.messageSupport}>
                            <View style={{ alignSelf: 'flex-start' }}>
                                <Text style={{ fontSize: RFValue(10) }}>{item.title}</Text>
                            </View>

                            <View style={{ width: '70%' }}>
                                <Image source={{uri: item.isImage}}
                                    style={{
                                        height: RFValue(120),
                                        width: RFValue(120),
                                    }} />
                            </View>
                        </View>
                    </View>
                }
                {item.isImage === '' && item.documentName === '' &&
                    <View style={ChatListS.container}>
                        <View style={item.user != 1 ? ChatListS.messageClient : ChatListS.messageSupport}>
                            <View style={{ alignSelf: 'flex-start' }}>
                                <Text style={{ fontSize: RFValue(10) }}>{item.title}</Text>
                            </View>

                            <View style={{ width: '70%' }}>
                                <Text style={ChatListS.titleDescription}>{item.message}</Text>
                                <Text style={ChatListS.time}>{item.date}</Text>
                            </View>
                        </View>
                    </View>
                }
                {item.documentName !== '' &&
                    <View style={ChatListS.container}>
                        <View style={item.user != 1 ? ChatListS.messageClient : ChatListS.messageSupport}>
                            <View style={{ alignSelf: 'flex-start' }}>
                                <Text style={{ fontSize: RFValue(10) }}>{item.title}</Text>
                            </View>

                            <View style={{ width: '70%' }}>
                                <Text style={ChatListS.titleDescription}>{item.documentName}</Text>
                            </View>
                        </View>
                    </View>
                }
            </>
        )
    }

    return (
        <FlatList
            keyExtractor={(_, i) => i}
            data={chats}
            renderItem={(item) => message(item)}
        />
    )
}


export default ChatList