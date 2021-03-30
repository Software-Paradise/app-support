import { RFValue, Colors, } from '../../Utils/constants'

export const FormSupportS = {
    container: {
        //flex: 1,
        padding: RFValue(10),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: '70%'
    },
    containerTitle: {
        justifyContent: 'flex-start'
    },
    containerInput: {
        flexDirection: "column",
        width: "100%",
        marginVertical: 10,
    },
    containerButtons: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    card: {
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardSupport,
        //marginHorizontal: RFValue(10),
        padding: RFValue(10),
    },
    title: {
        color: Colors.colorSubtitle,
        fontSize: RFValue(12),
    },
    titleDescription: {
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(15),
        textAlign: 'justify'
    },
    titleInput: {
        borderWidth: 0.5,
        borderColor: Colors.colorCardSupport,
        borderBottomColor: Colors.colorCardClient,
        padding: RFValue(5),
        color:'#FFFF'
    },
    row: {
        alignItems: "center",
        position: "relative",
        // marginBottom: 5,
        flexDirection: "row",
    },
    textError: {
        color: Colors.colorError,
        fontSize: RFValue(12)
    }
}