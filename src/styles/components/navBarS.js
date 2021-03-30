import { Platform } from 'react-native'
import { isIphoneX } from 'react-native-iphone-x-helper'
import { RFValue, Colors } from '../../Utils/constants'

export const NavBarS = {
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
}