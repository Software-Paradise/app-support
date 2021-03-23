import React from 'react'
import { View, Text, TouchableOpacity, } from 'react-native'

import { RFValue, Colors } from '../../Utils/constants'

import Modal from 'react-native-modal'
import Icon from 'react-native-vector-icons/Feather'

import { OptionModalS } from '../../styles/components/optionModalS'


const Modalchat = ({ isVisibleModal, closeModal }) => {

    return (
        <View>
            <Modal
                style={OptionModalS.modalStyle}
                isVisible={isVisibleModal}
                onBackButtonPress={closeModal}
                backdropOpacity={0}
                onBackdropPress={closeModal}
                hideModalContentWhileAnimating={true}>
                <View style={OptionModalS.container}>
                    <TouchableOpacity
                        style={OptionModalS.bottomOption}>
                        <Icon name="image" color={Colors.colorIcons} size={RFValue(30)} />
                        <Text style={OptionModalS.textStyle}> Imagenes</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={OptionModalS.bottomOption}>
                        <Icon name="file" color={Colors.colorIcons} size={RFValue(30)} />
                        <Text style={OptionModalS.textStyle}> Documentos</Text>
                    </TouchableOpacity>
                </View>
            </Modal>
        </View>
    )
}

export default Modalchat
