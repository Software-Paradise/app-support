import React from 'react'
import { View, ScrollView } from 'react-native'

// Import Components
import Container from '../Components/Container/container'
import CardSupport from '../Components/CardSupport/CardSupoort'
import FormSupport from '../Components/FormSupport/FormSupport'
import ChatList from '../Components/ChatList/ChatList'
import InputMessage from '../Components/ImputMessage/ImputMessage'

const Home = ({data}) => {

    console.log(`Home: ${data}`)
    return (
        <Container>
            <ScrollView>
                <View style={{ padding: 10 }}>
                    <CardSupport />
                    <FormSupport />
                    <ChatList newMessage = {data}/>
                </View>
            </ScrollView>
            <InputMessage />
        </Container>
    )
}

export default Home