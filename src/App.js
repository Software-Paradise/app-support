import React, {useState} from 'react'
// import { StatusBar } from 'react-native'

// Import Navigation
// import 'react-native-gesture-handler';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';

// Import View
import Home from './Views/index'
import InputMessage from './Components/ImputMessage/ImputMessage'
import ChatList from './Components/ChatList/ChatList'
import { ChatContext } from './hooks/chatContext'
import Chat from './Views/chat'


// const Stack = createStackNavigator();

const App = () => {

  const [isNewMessage, setNewMessage] = useState('')

  return(
    <Chat isNewMessage={isNewMessage} setNewMessage={setNewMessage}/>
  )

//   return (
//     <ChatContext.Provider
//       value={
//         isNewMessage,
//         setNewMessage
//       }
//     >
//       <StatusBar translucent={true} hidden={true} />
//         <NavigationContainer>
//           <Stack.Navigator initialRouterName='Home' screenOptions={{ headerShown: false }}>
//             <Stack.Screen name='Home' component={Home} options={{ headerShown: false }} />
//             <Stack.Screen name='Chat' component={ChatList} options={{ headerShown: false }} />
//             <Stack.Screen name='Input' component={InputMessage} options={{ headerShown: false }} />
//           </Stack.Navigator>
//         </NavigationContainer>
//     </ChatContext.Provider>
//   )
}

export default App;
