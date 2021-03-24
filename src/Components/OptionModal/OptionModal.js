import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { RFValue, Colors, checkPermissionCamera } from '../../Utils/constants'

import Modal from 'react-native-modal'
import Icon from 'react-native-vector-icons/Feather'

import { OptionModalS } from '../../styles/components/optionModalS'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const optionsOpenCamera = {
    //noData: true,
    maxHeight: 1024,
    maxWidth: 1024,
    quality: 0.5,
    mediaType: 'photo',
    storageOptions: {
        skipBackup: true,
        path: "Pictures/ myAppPicture /", //-->this is FUCK neccesary
        privateDirectory: true,
        cameraRoll: false
    }
}

const Modalchat = ({ isVisibleModal, closeModal }) => {

    const uploadImageCamera = async () => {
        try {
            await checkPermissionCamera()
            launchCamera(optionsOpenCamera, (response) => {
                console.log(response)
            })
        } catch (error) {
            console.log(error)
        }
    }
    const uploadImageGalery = () => {

        launchImageLibrary(optionsOpenCamera, (response) => {
            console.log(response)
        })

    }

    return (
        <View>
            <Modal
                style={OptionModalS.modalStyle}
                animationInTiming={100}
                animationOutTiming={100}
                isVisible={isVisibleModal}
                onBackButtonPress={closeModal}
                backdropOpacity={0}
                onBackdropPress={closeModal}
                hideModalContentWhileAnimating={true}>
                <View style={OptionModalS.container}>
                    <TouchableOpacity
                        style={OptionModalS.bottomOption}
                        onPress={uploadImageGalery}>
                        <Icon name="image" color={Colors.colorIcons} size={RFValue(30)} />
                        <Text style={OptionModalS.textStyle}> Imagenes</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={OptionModalS.bottomOption}
                        onPress={uploadImageCamera}>
                        <Icon name="camera" color={Colors.colorIcons} size={RFValue(30)} />
                        <Text style={OptionModalS.textStyle}> Tomar foto</Text>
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
