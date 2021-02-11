import React from 'react'
import { View, Image, StyleSheet, Text, TouchableOpacity, Platform } from 'react-native'

// Import Components
import { isIphoneX } from 'react-native-iphone-x-helper'
import { RFValue, deleteStorage, Colors,GlobalStyles } from '../../Utils/constants'

// Redux Store
/* import store from '../../Store/store'
import { DELETESTORAGE } from '../../Store/ActionsTypes' */

// Import Assets
import logo from '../../Static/Image/logo.png'
const NavBar = ({ config = {} }) => {
    return (
        <>
            <View style={styles.container}>
                <View style={styles.row}>
                    <Image source={logo} style={styles.logo} />

                    <View style={{justifyContent:'center'}}>
                        <Text style={styles.title}>Soporte</Text>
                        <Text style={styles.title}>AlySystem</Text>
                    </View>
                </View>

                <TouchableOpacity>
                    <Text style={GlobalStyles.textButtonPrimaryLine}>Finalizar</Text>
                </TouchableOpacity>
            </View>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        backgroundColor: Colors.colorCardSupport,
        paddingHorizontal: 10,
        paddingTop: (Platform.OS === "ios" && isIphoneX()) ? RFValue(25) : 0,
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between"
    },
    logo: {
        resizeMode: "contain",
        height: RFValue(60),
        width: RFValue(50),
    },
    row: {
        flexDirection: 'row',
    },
    title: {
        color:Colors.colorPrincipalTitle,
        fontSize:RFValue(14)
    }
})

export default NavBar