import { useState } from 'react'

const useMessageImage = () => {

    const [isImage, setImage] = useState(false)

    const [image, setNewImage] = useState('')

    const setIsImage = (bool) => { setImage(bool) }

    const newImage = (uriImage) => isImage ? setNewImage(uriImage) : ''

    return [isImage, setIsImage, image, newImage]
}

export default useMessageImage