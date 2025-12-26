import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AntDesign from 'react-native-vector-icons/AntDesign';

import SearchScreen from '../screens/SearchScreen';
import EventsScreen from '../screens/EventsScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                    let iconName;
                    if (route.name === 'SearchScreen') iconName = 'search1';
                    else if (route.name === 'EventsScreen') iconName = 'calendar';
                    else if (route.name === 'FavouritesScreen') iconName = 'heart';
                    else if (route.name === 'ProfileScreen') iconName = 'user';
                    return <AntDesign name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "black",
                tabBarStyle: styles.tabBar,
                tabBarIconStyle: styles.tabIcon,
                tabBarLabelStyle: styles.tabLabel,
                headerShown: false,
            })}
        >
            <Tab.Screen name="SearchScreen" component={SearchScreen} options={{tabBarLabel: 'Search'}} />
            <Tab.Screen name="EventsScreen" component={EventsScreen} options={{tabBarLabel: 'Events'}} />
            <Tab.Screen name="FavouritesScreen" component={FavouritesScreen} options={{tabBarLabel: 'Favourites'}} />
            <Tab.Screen name="ProfileScreen" component={ProfileScreen} options={{tabBarLabel: 'Profile'}} />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        height: 70,
    },
    tabLabel: {
        paddingTop: 5,
    },
    tabIcon: {
        marginTop: 5,
    },
});