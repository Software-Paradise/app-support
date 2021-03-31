import React, { useState } from 'react'

// Import View
import ChatV from './Views/ChatV'

const App = () => {

  const [isNewMessage, setNewMessage] = useState({message: '', uriImage: '', documentName: '',})

  const [isImage, setImage] = useState('')

  const [isDocument, setDocument] = useState('')

  return (
    <ChatV isNewMessage={isNewMessage}
      setNewMessage={setNewMessage} 
      isImage={isImage}
      setImage={setImage}
      isDocument={isDocument}
      setDocument={setDocument}/>
  )

}

export default App;
