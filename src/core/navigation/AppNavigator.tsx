import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabNavigator';
import { ROUTES } from './navigation';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name={ROUTES.BOTTOM_TABS} component={BottomTabs} />

      {/* <Stack.Screen
        name={ROUTES.PRODUCT_DETAIL}
        component={ProductDetailScreen}
      /> */}
    </Stack.Navigator>
  );
};

export default AppStack;
