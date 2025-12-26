import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from "react-native-safe-area-context";

import LoginScreen from '../screens/LoginScreen';
import TabNavigator from './TabNavigator';
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

function App() {
    const user = useSelector((state) => state.user.user);
    
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                {user ?
                    <TabNavigator /> :
                    <Stack.Navigator>
                        <Stack.Screen name="LoginScreen" component={LoginScreen} options={{headerShown: false}} />
                    </Stack.Navigator>}
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

export default App;