import React, { useState } from 'react'
import { View, TextInput, TouchableOpacity } from 'react-native'

// Import functions and constants
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'
// Import Styles
import { InputMessageS } from '../../styles/components/inputMessageS'
// Import Components
import Icon from 'react-native-vector-icons/Feather'
import ModalChat from '../../Components/OptionModal/OptionModal'

const ImputMessage = ({ setNewMessage }) => {

    const [isVisibleModal, setVisibleModal] = useState(false)
    const [value, setValue] = useState('')

    const updatemessage = () => {
        setNewMessage(value)
    }

    const closeModal = () => setVisibleModal(false)

    return (
        <View styles={InputMessageS.container}>
            <View style={InputMessageS.subContainer}>
                <View style={InputMessageS.containerButtons}>
                    <TouchableOpacity style={InputMessageS.button} onPress={() => setVisibleModal(true)}>
                        <Icon name="plus" color={Colors.colorIcons} size={30} />
                    </TouchableOpacity>

                    <TextInput
                        style={[GlobalStyles.textInput, { flex: 1 }]}
                        value={value}
                        onChangeText={setValue}
                        placeholder='Ingrese su texto aquí'
                        placeholderTextColor={Colors.colorSubtitle}
                        multiline={true}
                    />

                    <TouchableOpacity style={InputMessageS.button}
                        onPress={updatemessage}>
                        <Icon name="send" color={Colors.colorIcons} size={RFValue(30)} />
                    </TouchableOpacity>

                    <ModalChat isVisibleModal={isVisibleModal} closeModal={closeModal} />

                </View>
            </View>
        </View>
    )
}

export default ImputMessage