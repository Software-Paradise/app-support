import React, { useState } from 'react'
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native'

// Import Constanst
import { RFValue, Colors, GlobalStyles, showNotification } from '../../Utils/constants'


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
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.containerTitle}>
                    <Text style={styles.title}>Hola</Text>
                    <Text style={styles.titleDescription}>Hola, porfavor complete el siguiente formulario para recibir soporte tecnico</Text>
                </View>

                <View style={styles.containerInput}>
                    <View style={styles.row}>
                        <Text style={styles.title}>Nombre:</Text>
                    </View>

                    <TextInput
                        style={styles.titleInput}
                        placeholder='Ingrese su nombre'
                        placeholderTextColor={Colors.colorSubtitle}
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View style={styles.containerInput}>
                    <View style={styles.row}>
                        <Text style={styles.title}>Apellido:</Text>
                    </View>

                    <TextInput
                        style={styles.titleInput}
                        placeholder='Ingrese su apellido'
                        placeholderTextColor={Colors.colorSubtitle}
                        value={lastName}
                        onChangeText={setLastName}
                    />
                </View>

                <View style={styles.containerInput}>
                    <View style={styles.row}>
                        <Text style={styles.title}>Correo:</Text>
                    </View>

                    <TextInput
                        style={styles.titleInput}
                        placeholder='Ingrese su correo'
                        placeholderTextColor={Colors.colorSubtitle}
                        keyboardType='email-address'
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                <View style={styles.containerInput}>
                    <View style={styles.row}>
                        <Text style={styles.title}>Asunto:</Text>
                    </View>

                    <TextInput
                        style={styles.titleInput}
                        value={subjet}
                        onChangeText={setSubjet}
                        multiline={true}
                    />
                </View>

                <View style={styles.containerButtons}>
                    <TouchableOpacity>
                        <Text style={GlobalStyles.textButtonSecundariLine}>Enviar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        padding: RFValue(10),
        flexDirection: 'row',
        justifyContent: 'flex-start',
        width: '70%'
    },
    containerTitle: {
        justifyContent: 'flex-start'
    },
    containerInput: {
        flexDirection: "column",
        width: "100%",
        marginVertical: 10,
    },
    containerButtons: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    card: {
        backgroundColor: Colors.colorCardSupport,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.colorCardSupport,
        //marginHorizontal: RFValue(10),
        padding: RFValue(10),
    },
    title: {
        color: Colors.colorSubtitle,
        fontSize: RFValue(12),
    },
    titleDescription: {
        color: Colors.colorPrincipalTitle,
        fontSize: RFValue(15),
        textAlign: 'justify'
    },
    titleInput: {
        borderWidth: 0.5,
        borderColor: Colors.colorCardSupport,
        borderBottomColor: Colors.colorCardClient,
        padding: RFValue(5),
        color:'#FFFF'
    },
    row: {
        alignItems: "center",
        position: "relative",
        // marginBottom: 5,
        flexDirection: "row",
    },
    textError: {
        color: Colors.colorError,
        fontSize: RFValue(12)
    }
})

export default FormSupport