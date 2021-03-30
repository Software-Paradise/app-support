import { RFValue, Colors, } from '../../Utils/constants'

export const InputMessageS = {
    container: {
        overflow: "hidden",
        position: "absolute",
        bottom: 0,
        width: "100%",
        zIndex: 100,
    },
    subContainer: {
        backgroundColor: Platform.OS === "ios" ? "transparent" : Colors.colorCardSupport,
        position: "relative",
    },
    containerButtons: {
        alignSelf: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        paddingTop: 5,
        paddingBottom: 5
    },
    button: {
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        // backgroundColor: "rgba(255, 255, 255, 0.1)",
        padding: RFValue(5),
        margin: RFValue(5)
        //flex: 1,
    },
}