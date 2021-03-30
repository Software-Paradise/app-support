import React from 'react'
import { View, Image, Text, TouchableOpacity } from 'react-native'

// Import Components

import { GlobalStyles } from '../../Utils/constants'
// Import Styles
import { NavBarS } from '../../styles/components/navBarS'

// Redux Store
/* import store from '../../Store/store'
import { DELETESTORAGE } from '../../Store/ActionsTypes' */

// Import Assets
import logo from '../../assets/img/logo.png'
const NavBar = ({ config = {} }) => {
    return (
        <>
            <View style={NavBarS.container}>
                <View style={NavBarS.row}>
                    <Image source={logo} style={NavBarS.logo} />

                    <View style={{justifyContent:'center'}}>
                        <Text style={NavBarS.title}>Soporte</Text>
                        <Text style={NavBarS.title}>AlySystem</Text>
                    </View>
                </View>

                <TouchableOpacity>
                    <Text style={GlobalStyles.textButtonPrimaryLine}>Finalizar</Text>
                </TouchableOpacity>
            </View>
        </>
    )
}


export default NavBar