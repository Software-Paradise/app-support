import { RFValue, Colors, } from '../../Utils/constants'

export const CardSupportS = {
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
        fontSize: RFValue(20)
    },
    subTitle: {
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(14),
        textAlign: 'justify'
    }
}
