import React from 'react'
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native'

// Import functions and constants
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'

// Import Components
import Icon from 'react-native-vector-icons/Feather'


const ImputMessage = () => {
    return (
        <View styles={styles.container}>
            <View style={styles.subContainer}>
                <View style={styles.containerButtons}>
                    <TouchableOpacity style={styles.button}>
                        <Icon name="plus" color={Colors.colorIcons} size={30} />
                    </TouchableOpacity>

                    <TextInput
                        style={[GlobalStyles.textInput, { flex: 1, padding:10 }]}
                        placeholder='aasadad'
                        placeholderTextColor={Colors.colorSubtitle}
                        multiline={true}
                    />

                    <TouchableOpacity style={styles.button}>
                        <Icon name="send" color={Colors.colorIcons} size={RFValue(30)} />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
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

})

export default ImputMessage