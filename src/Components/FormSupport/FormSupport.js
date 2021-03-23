import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'

// Import Constanst
import { Colors, GlobalStyles, showNotification } from '../../Utils/constants'
// Import Styles
import { FormSupportS } from '../../styles/components/formSupportS' 

const FormSupport = () => {
    const [name, setName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [subjet, setSubjet] = useState('')

    const submit = async () => {
        try {
            const { data } = await Petition.post({})
        } catch (error) {
            showNotification(error.toString())
        }
    }

    return (
        <View style={FormSupportS.container}>
            <View style={FormSupportS.card}>
                <View style={FormSupportS.containerTitle}>
                    <Text style={FormSupportS.title}>Hola</Text>
                    <Text style={FormSupportS.titleDescription}>Hola, porfavor complete el siguiente formulario para recibir soporte tecnico</Text>
                </View>

                <View style={FormSupportS.containerInput}>
                    <View style={FormSupportS.row}>
                        <Text style={FormSupportS.title}>Nombre:</Text>
                    </View>

                    <TextInput
                        style={FormSupportS.titleInput}
                        placeholder='Ingrese su nombre'
                        placeholderTextColor={Colors.colorSubtitle}
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View style={FormSupportS.containerInput}>
                    <View style={FormSupportS.row}>
                        <Text style={FormSupportS.title}>Apellido:</Text>
                    </View>

                    <TextInput
                        style={FormSupportS.titleInput}
                        placeholder='Ingrese su apellido'
                        placeholderTextColor={Colors.colorSubtitle}
                        value={lastName}
                        onChangeText={setLastName}
                    />
                </View>

                <View style={FormSupportS.containerInput}>
                    <View style={FormSupportS.row}>
                        <Text style={FormSupportS.title}>Correo:</Text>
                    </View>

                    <TextInput
                        style={FormSupportS.titleInput}
                        placeholder='Ingrese su correo'
                        placeholderTextColor={Colors.colorSubtitle}
                        keyboardType='email-address'
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                <View style={FormSupportS.containerInput}>
                    <View style={FormSupportS.row}>
                        <Text style={FormSupportS.title}>Asunto:</Text>
                    </View>

                    <TextInput
                        style={FormSupportS.titleInput}
                        value={subjet}
                        onChangeText={setSubjet}
                        multiline={true}
                    />
                </View>

                <View style={FormSupportS.containerButtons}>
                    <TouchableOpacity>
                        <Text style={GlobalStyles.textButtonSecundariLine}>Enviar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default FormSupport