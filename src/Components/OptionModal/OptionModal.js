import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { RFValue, Colors, checkPermissionCamera } from '../../Utils/constants'

import Icon from 'react-native-vector-icons/Feather'

import { OptionModalS } from '../../styles/components/optionModalS'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import DocumentPicker from 'react-native-document-picker'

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

const Modalchat = ({ setImage, setVisibleModal, setDocument }) => {

    const uploadImageCamera = async () => {
        try {
            await checkPermissionCamera()
            launchCamera(optionsOpenCamera, (response) => {
                console.log(response)
                setImage(response.uri)
            })
        } catch (error) {
            console.log(error)
        }
        setVisibleModal(false)
    }
    const uploadImageGalery = () => {

        launchImageLibrary(optionsOpenCamera, (response) => {
            console.log(response)
            setImage(response.uri)
        })
        setVisibleModal(false)
    }
    const uploadDocument = async () => {
        try {
            const res = await DocumentPicker.pick({
                type: [DocumentPicker.types.pdf, DocumentPicker.types.doc, DocumentPicker.types.docx],
            })
            console.log(res.name)
            setDocument(res.name)
        } catch (error) {
            console.log(error)
        }
        setVisibleModal(false)
    }

    return (
        <View style={OptionModalS.container}>
            <TouchableOpacity
                style={OptionModalS.bottomOption}
                onPress={uploadImageGalery}>
                <Icon name="image" color={Colors.colorIcons} size={RFValue(26)} />
                <Text style={OptionModalS.textStyle}> Imagenes</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={OptionModalS.bottomOption}
                onPress={uploadImageCamera}>
                <Icon name="camera" color={Colors.colorIcons} size={RFValue(26)} />
                <Text style={OptionModalS.textStyle}> Tomar foto</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={OptionModalS.bottomOption}
                onPress={uploadDocument}>
                <Icon name="file" color={Colors.colorIcons} size={RFValue(26)} />
                <Text style={OptionModalS.textStyle}> Documentos</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Modalchat
