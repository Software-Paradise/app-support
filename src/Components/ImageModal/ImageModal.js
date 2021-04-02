import React from 'react'
import { View, Image } from 'react-native'
import { ImageModalS } from '../../styles/components/ImageModalS'

const ImageModal = ({isImage}) => {
    return (
    <View style={ImageModalS.container}>
        <Image style={ImageModalS.image} source={{ uri: isImage }} />
    </View>
    )
}

export default ImageModal