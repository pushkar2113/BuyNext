/* eslint-disable react/no-unstable-nested-components */
import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../../features/home/presentation/screens/HomeScreen';

import { CustomTabBar } from '../../features/home/presentation/components/CustomTabBar';
import AddScreen from '../../features/home/presentation/screens/AddScreen';
import FavScreen from '../../features/home/presentation/screens/FavScreen';
import NotificationScreen from '../../features/home/presentation/screens/NotificationScreen';
import ProfileScreen from '../../features/home/presentation/screens/ProfileScreen';
import { ROUTES } from './navigation';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Tab.Screen name={ROUTES.FAV} component={FavScreen} />
      <Tab.Screen name={ROUTES.ADD} component={AddScreen} />
      <Tab.Screen name={ROUTES.NOTIFICATION} component={NotificationScreen} />
      <Tab.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabs;
