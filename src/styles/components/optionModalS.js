import { RFValue, Colors, } from '../../Utils/constants'

export const OptionModalS = {
    container: {
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.colorIcons,
    },
    bottomOption: {
        padding: RFValue(8),
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    modalStyle: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: 'white',
    },
    textStyle: {
        alignSelf: 'center',
        textAlign: 'center',
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(18),
    }
}


// style={{
//     flex: 1,
//     flexDirection: 'column',
//     alignItems: 'center'
// }}
// isVisible = { isVisibleModal }
// onBackButtonPress = { closeModal }
// backdropOpacity = { 0} onBackdropPress = { closeModal }
// hideModalContentWhileAnimating = { true}