import React from 'react'
import { View, Text, StyleSheet, Image, TouchableOpacity, Platform, FlatList } from 'react-native'

// Import Constanst
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'

const ChatList = () => {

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

    const message = ({ item }) => {
        return (
            <View style={styles.container}>
                <View style={item.user != 1 ? styles.messageClient : styles.messageSupport}>
                    <View style={{alignSelf:'flex-start'}}>
                        <Text style={{ fontSize: RFValue(10) }}>{item.title}</Text>
                    </View>

                    <View style={{width:'70%'}}>
                        <Text>{item.message}</Text>
                        <Text style={styles.time}>{item.date}</Text>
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

const styles = StyleSheet.create({
    container: {
        padding: RFValue(10),
        flexDirection: 'column',
        width: '100%'
    },
    messageClient: {
        flex: 1,
        alignSelf: 'flex-start',
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardSupport,
        padding: RFValue(10),
        //margin:RFValue(5)
    },
    messageSupport: {
        flex: 1,
        alignSelf: 'flex-end',
        backgroundColor: Colors.colorCardClient,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardClient,
        padding: RFValue(10),
        // margin:RFValue(5)
    },
    time: {
        fontSize: RFValue(10),
        color: "#FFF"
    }
})

export default ChatList