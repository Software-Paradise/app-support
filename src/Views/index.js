import React from 'react'
import { View, ScrollView } from 'react-native'

// Import Components
import Container from '../Components/Container/container'
import CardSupport from '../Components/CardSupport/CardSupoort'
import FormSupport from '../Components/FormSupport/FormSupport'

const Home = () => {
    return (
        <Container>
            <ScrollView>
                <View style={{ padding: 10 }}>
                    <CardSupport />
                    <FormSupport />
                </View>
            </ScrollView>
        </Container>
    )
}

export default Home