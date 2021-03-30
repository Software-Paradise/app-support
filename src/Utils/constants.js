import Asyncstorage from '@react-native-community/async-storage'
import { Platform, StatusBar, Dimensions, StyleSheet, Alert } from 'react-native'

// Import functions
import axios from 'axios'
import { PERMISSIONS, check, RESULTS, request } from 'react-native-permissions'
import { isIphoneX } from 'react-native-iphone-x-helper'
import moment from 'moment'

// Redux Store

// Constanst
const keyStorage = '@storage'

const { height, width } = Dimensions.get('window')
const standardLength = width > height ? width : height

const offset = width > height ? 0 : Platform.OS === 'ios' ? 78 : StatusBar.currentHeight

const deviceHeight = isIphoneX() || Platform.OS === 'android' ? standardLength - offset : standardLength

// guideline height for standard 5" device screen is 680
export const RFValue = (fontSize = 0, standardScreenHeight = 680) => {
    const heightPercent = (fontSize * deviceHeight) / standardScreenHeight
    return Math.round(heightPercent)
}

export const Colors = {
    colorMain: '#131313',
    colorCardClient: '#4A4A4A',
    colorCardSupport: '#2A2A2A',
    colorSubtitle: '#B3B3B3',
    colorPrincipalTitle: '#FFFFFF',
    colorIcons: '#5077DE',
    colorError:'#c0392b'
}


const buttonStyle = {
    alignItems: "center",
    borderRadius: 25,
    justifyContent: "center",
    padding: 8,
}

export const GlobalStyles = {
    superContainer: {
        flex: 1,
        backgroundColor: Colors.colorMain
    },

    button: buttonStyle,

    textInput: {
        backgroundColor: Colors.colorMain,
        borderRadius: 7,
        color: '#FFF',
        padding: RFValue(10),
    },

    textButton: {
        color: Colors.colorMain,
        fontWeight: 'bold',
        fontSize: Platform.OS === "ios" ? RFValue(14) : RFValue(18),
        textTransform: "uppercase",
    },

    buttonPrimaryLine: {
        ...buttonStyle,
        borderWidth: 1,
        borderColor: Colors.colorYellow,
    },

    textButtonPrimaryLine: {
        color: Colors.colorIcons,
        fontSize: Platform.OS === "ios" ? RFValue(14) : RFValue(18),
        //textTransform: "uppercase", 
    },
    textButtonSecundariLine: {
        color: Colors.colorIcons,
        fontSize: Platform.OS === "ios" ? RFValue(14) : RFValue(18),
        //textTransform: "uppercase",
        textDecorationLine:"underline" 
    },
}

const PORT = "3085"

/**Direction for server */
export const serverAddress = Platform.OS === "ios" ? `http://localhost:${PORT}` : `http://192.168.0.125:${PORT}`

export const Petition = axios.create({
    baseURL: serverAddress,
    validateStatus: (status) => {
        if (status === 401) {
            Alert.alert("AlyPay", "Tu sesion ha caducado", [
                {
                    text: "Ok",
                    onPress: () => logOutApp()
                }
            ])

            return true
        } else {
            return (status >= 200 && status < 300)
        }
    }
})

/**Muestra una notificacion con estilo global */
export const showNotification = (message = "", type = "info" | "error" | "warning") => {
    showMessage({
        message: "Speed Tradings",
        description: message,
        color: "#FFF",
        backgroundColor: "#EE5A24",
        icon: "warning",
        duration: 10000,
    })
}


/**Setea los datos de api storage modo encriptado */
export const setStorage = async (json = {}) => {
    const data = JSON.stringify(json)

    await Asyncstorage.setItem(keyStorage, data)
}

/** Elimina el api storage de localstorage */
export const deleteStorage = async () => {
    await Asyncstorage.removeItem(keyStorage)
}

/**Desencripta el api storage del dashboard y lo retorna */
export const getStorage = async () => {
    const storage = await Asyncstorage.getItem(keyStorage)

    if (storage) {
        return JSON.parse(storage)
    } else {
        return {}
    }
}

/**
 * Reducer para estados generales
 * 
 * @param {*} state 
 * @param {*} action 
 */
export const reducer = (state, action) => {
    return {
        ...state,
        [action.type]: action.payload
    }
}

/**
 * Funcion que retorna las cabeceras de la peticions
 */
export const getHeaders = () => {
    const { token } = storeRedux.getState().globalStorage

    return {
        headers: {
            "x-auth-token": token
        }
    }
}

/**Metodo tradicional para verificar los permisos de la camara */
export const checkPermissionCamera = () => new Promise(async (resolve, reject) => {
    try {
        await request(PERMISSIONS.ANDROID.CAMERA)
        const result = await check(PERMISSIONS.ANDROID.CAMERA)

        // verificamos los tres posibles errores de permisos
        switch (result) {
            case RESULTS.DENIED: {
                throw String("Permiso de camara denegado")
            }

            case RESULTS.BLOCKED: {
                throw String("El permiso está denegado y ya no se puede solicitar")
            }

            case RESULTS.UNAVAILABLE: {
                throw String("Esta función no está disponible")
            }
        }

        resolve()
    } catch (error) {
        reject(error)
    }
})