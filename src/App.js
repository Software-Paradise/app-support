import React from 'react'
import { StatusBar } from 'react-native'

// Import Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import View
import Home from './Views/index'
import InputMessage from './Components/ImputMessage/ImputMessage'

const Stack = createStackNavigator();

const App = () => {
  return (
    <>
      <StatusBar translucent={true} hidden={true} />

      <NavigationContainer>
        <Stack.Navigator initialRouterName='Home' screenOptions={{ headerShown: false }}>
          <Stack.Screen name='Home' component={Home} options={{ headerShown: false }} />
        </Stack.Navigator>
        <InputMessage />
      </NavigationContainer>
    </>
  )
}

export default App;
