import React from 'react'
import { View, Text } from 'react-native'

// Import Components
import Container from '../Components/Container/container'
import CardSupport from '../Components/CardSupport/CardSupoort'
import InputMessage from '../Components/ImputMessage/ImputMessage'

const Home = () => {
    return (
        <Container>
            <View style={{ padding: 10 }}>
                <CardSupport />
            </View>
        </Container>
    )
}

export default Home