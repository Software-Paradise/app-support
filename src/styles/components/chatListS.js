import { RFValue, Colors, } from '../../Utils/constants'


export const ChatListS = {
    container: {
        padding: RFValue(10),
        flexDirection: 'column',
        width: '100%'
    },
    messageClient: {
        flex: 1,
        alignSelf: 'flex-start',
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardSupport,
        padding: RFValue(10),
        //margin:RFValue(5)
    },
    messageSupport: {
        flex: 1,
        alignSelf: 'flex-end',
        backgroundColor: Colors.colorCardClient,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardClient,
        padding: RFValue(10),
        // margin:RFValue(5)
    },
    time: {
        fontSize: RFValue(10),
        color: "#FFF"
    },
    titleDescription: {
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(15),
        textAlign: 'justify'
    },
}