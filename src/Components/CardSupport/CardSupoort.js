import React from 'react'
import { View, Text, StyleSheet, Image } from 'react-native'

// Import Components
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'

// Import Assets
import logo from '../../Static/Image/logo.png'

const CardSupport = () => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={{ width: '30%' }}>
                    <Image source={logo} style={styles.logo} />
                </View>

                <View style={{ width: '70%' }}>
                    <Text style={styles.title}>Wiston Valverde</Text>
                    <Text style={styles.subTitle}>Agente de servicio al cliente autorizado por Alysystem atendera su caso</Text>
                </View>
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardSupport,
        //marginHorizontal: RFValue(10),
        padding: RFValue(10),
    },
    containerPerfil: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    logo: {
        borderRadius: 10,
        height: RFValue(80),
        resizeMode: "cover",
        overflow: "hidden",
        marginRight: RFValue(10),
        width: RFValue(80),
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: Colors.colorPrincipalTitle,
        fontSize:RFValue(20)
    },
    subTitle: {
        color: Colors.colorPrincipalTitle,
        fontSize:RFValue(14),
        textAlign:'justify'
    }
})

export default CardSupport