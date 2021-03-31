import React from 'react'
import { View, ScrollView, StatusBar } from 'react-native'

// Import Components
import Container from '../Components/Container/container'
import CardSupport from '../Components/CardSupport/CardSupoort'
import FormSupport from '../Components/FormSupport/FormSupport'
import ChatList from '../Components/ChatList/ChatList'
import InputMessage from '../Components/ImputMessage/ImputMessage'

const ChatV = ({ isNewMessage, setNewMessage, isImage, setImage, isDocument, setDocument }) => {

    return (
        <>
            <StatusBar translucent={true} hidden={true} />
            <Container>
                <ScrollView>
                    <View style={{ padding: 10 }}>
                        <CardSupport />
                        <FormSupport />
                        <ChatList isNewMessage={isNewMessage} />
                    </View>
                </ScrollView>
                <InputMessage
                    setNewMessage={setNewMessage}
                    isImage={isImage}
                    setImage={setImage} 
                    isDocument={isDocument}
                    setDocument={setDocument}/>
            </Container>
        </>

    )
}

export default ChatV