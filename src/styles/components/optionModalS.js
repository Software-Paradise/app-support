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
        width: '100%',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    modalStyle: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center'
    },
    textStyle: {
        alignSelf: 'center',
        textAlign: 'center',
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(22),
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