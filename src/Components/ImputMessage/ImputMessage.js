import React, { useState } from 'react'
import { View, TextInput, TouchableOpacity, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'

// Import functions and constants
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'
// Import Styles
import { InputMessageS } from '../../styles/components/inputMessageS'
// Import Components
import Icon from 'react-native-vector-icons/Feather'
import ModalChat from '../../Components/OptionModal/OptionModal'


const ImputMessage = () => {

    const [isVisibleModal, setVisibleModal] = useState(false)
    const [isNewMessage, setNewMessage] = useState('')

    const navigation = useNavigation(isNewMessage)

    const updatemessage = () => {
        console.log(`Input: ${isNewMessage}`)
        navigation.navigate('Home', { data: isNewMessage })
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
                        value={isNewMessage}
                        onChangeText={setNewMessage}
                        placeholder='Ingrese su texto aquí'
                        placeholderTextColor={Colors.colorSubtitle}
                        multiline={true}
                    />

                    <TouchableOpacity style={InputMessageS.button}
                        onPress={updatemessage}>
                        <Icon name="send" color={Colors.colorIcons} size={RFValue(30)} />
                    </TouchableOpacity>

                    <ModalChat isVisibleModal={isVisibleModal} closeModal={closeModal} />

                    {/* <Modal backdropOpacity={0} isVisible={isVisibleModal} onBackButtonPress={() => setVisibleModal(false)} onBackdropPress={() => setVisibleModal(false)}>
                        <View style={{ backgroundColor: 'gray', width: '100%', height: '100%', }}>
                            <Text>I am the modal content!</Text>

                            <TouchableOpacity style={{ backgrounxdColor: '#fff', width: 50, height: 50 }}>
                                <Text style={{ color: 'black' }}>Adios</Text>
                            </TouchableOpacity>
                        </View>
                    </Modal> */}

                </View>
            </View>
        </View>
    )
}

export default ImputMessage