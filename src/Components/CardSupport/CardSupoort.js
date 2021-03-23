import React from 'react'
import { View, Text, Image } from 'react-native'

// Import Components

// Import Styles
import { CardSupportS } from '../../styles/components/cardSupportS'

// Import Assets
import logo from '../../assets/img/logo.png'

const CardSupport = () => {
    return (    
        <View style={CardSupportS.container}>
            <View style={CardSupportS.row}>
                <View style={{ width: '30%' }}>
                    <Image source={logo} style={CardSupportS.logo} />
                </View>

                <View style={{ width: '70%' }}>
                    <Text style={CardSupportS.title}>Wiston Valverde</Text>
                    <Text style={CardSupportS.subTitle}>Agente de servicio al cliente autorizado por Alysystem atendera su caso</Text>
                </View>
            </View>

        </View>
    )
}



export default CardSupport