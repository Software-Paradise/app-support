import React, { useState } from 'react'
import { View, TextInput, TouchableOpacity, Image } from 'react-native'

// Import functions and constants
import { RFValue, Colors, GlobalStyles } from '../../Utils/constants'
// Import Styles
import { InputMessageS } from '../../styles/components/inputMessageS'
// Import Components
import Icon from 'react-native-vector-icons/Feather'
import ModalChat from '../../Components/OptionModal/OptionModal'
import ImageModal from '../../Components/ImageModal/ImageModal'

const ImputMessage = ({ setNewMessage, isImage, setImage, isDocument, setDocument }) => {

    const [isVisibleModal, setVisibleModal] = useState(false)
    const [value, setValue] = useState('')

    const updatemessage = () => {
        setNewMessage({ message: value, uriImage: isImage, documentName: isDocument })
        setImage('')
        setDocument('')
    }

    return (
        <>
            {isVisibleModal &&
                <ModalChat
                    setImage={setImage}
                    setVisibleModal={setVisibleModal}
                    isDocument={isDocument}
                    setDocument={setDocument} />
            }
            {isImage != '' &&
                <ImageModal isImage={isImage}/>
            }
            <View style={InputMessageS.subContainer}>
                <View style={InputMessageS.containerButtons}>
                    <TouchableOpacity style={InputMessageS.button}
                        onPress={() => isVisibleModal ? setVisibleModal(false) : setVisibleModal(true)}>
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
                </View>
            </View>
        </>
    )
}

export default ImputMessage