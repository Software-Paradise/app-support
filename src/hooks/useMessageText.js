import { useState, useEffect } from 'react'

const UseMessageText = (chat) => {

    const [isNewMessage, setNewMessage] = useState('')

    const setNewMessage = (message) => setNewMessage(message)

    const [chats, setChats] = useState([])

    useEffect(() => { chat !== undefined ? setChats([...chats, chat]) : '' },[isNewMessage])

    return [isNewMessage, setNewMessage, chats]
}

export default UseMessageText()