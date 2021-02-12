import { combineReducers } from "redux"

// imports reducers
import { globalStorage } from "./globalStorage"
import { navigation } from "./navigation"

const reducers = combineReducers({
    globalStorage,
    navigation,
})

export default reducers