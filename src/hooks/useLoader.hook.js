/* eslint-disable no-undef */
import { useState } from 'react'
import {
    NativeEventEmitter,
    NativeModules,
    DeviceEventEmitter,
    Platform,
} from 'react-native'

const eventEmitter = Platform.select({
    ios: new NativeEventEmitter(NativeModules.ModuleWithEmitter),
    android: DeviceEventEmitter,
})

/**
 * Custom hook for control loader visualization
 */
export default function useLoader() {
    // Store loader status
    const [showLoader, setShowLoader] = useState(false)

    const _onShowLoader = _ => {
        setShowLoader(true)
    }

    const _onHideLoader = _ => {
        setShowLoader(false)
    }

    // Change loader status to true for show
    const _showLoader = _ => {
        eventEmitter.emit('_showLoader')
    }

    // Change loader status to false
    const _hideLoader = _ => {
        eventEmitter.emit('_hideLoader')
    }

    // Configure window listener for show loader
    const enableLoader = _ => {
        eventEmitter.addListener('_showLoader', _onShowLoader)
        eventEmitter.addListener('_hideLoader', _onHideLoader)
    }

    return [
        {
            isShowing: showLoader,
            show: _showLoader,
            hide: _hideLoader,
        },
        enableLoader,
    ]
}
