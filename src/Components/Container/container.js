import React from 'react'

import { GlobalStyles, Colors } from '../../Utils/constants'

// Import Components
import { SafeAreaView } from 'react-native'
import LinearGradient from 'react-native-linear-gradient'
import NavBar from '../NavBar/NavBar'

const Container = ({ children, hideNavbar, navBarConfig = {} }) => {
    return (
        <LinearGradient colors={['#172427', '#191e1f']} style={GlobalStyles.superContainer}>
            {
                !hideNavbar &&
                <NavBar config={navBarConfig} />
            }

            <SafeAreaView style={GlobalStyles.superContainer}>
                {children}
            </SafeAreaView>
        </LinearGradient>
    )
}

export default Container