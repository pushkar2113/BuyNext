// src/navigation/navigation.ts

import {
  createNavigationContainerRef,
  NavigatorScreenParams,
} from '@react-navigation/native';

/**
 * ROUTE CONSTANTS
 */
export const ROUTES = {
  SPLASH: 'Splash',
  ONBOARDING: 'OnBoarding',

  AUTH_STACK: 'AuthStack',
  APP_STACK: 'AppStack',

  LOGIN: 'Login',

  BOTTOM_TABS: 'BottomTabs',

  HOME: 'Home',
  FAV: 'Favorite',
  ADD: 'Add',
  NOTIFICATION: 'Notification',
  PROFILE: 'Profile',

  PRODUCT_DETAIL: 'ProductDetail',
} as const;

/**
 * TAB NAVIGATION TYPES
 */
export type TabParamList = {
  HomeScreen: undefined;
  SearchScreen: undefined;
  AddScreen: undefined;
  HeartScreen: undefined;
  ProfileScreen: undefined;
};

/**
 * APP STACK TYPES
 */
export type AppStackParamList = {
  BottomTabs: NavigatorScreenParams<TabParamList>;

  ProductDetail: {
    productId: number;
  };
};

/**
 * AUTH STACK TYPES
 */
export type AuthStackParamList = {
  Login: undefined;
};

/**
 * ROOT STACK TYPES
 */
export type RootStackParamList = {
  Splash: undefined;

  OnBoarding: undefined;

  AuthStack: NavigatorScreenParams<AuthStackParamList>;

  AppStack: NavigatorScreenParams<AppStackParamList>;
};

/**
 * NAVIGATION REF
 */
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * NAVIGATION SERVICE
 */
class NavigationService {
  navigate(name: keyof RootStackParamList, params?: any) {
    if (navigationRef.isReady()) {
      navigationRef.navigate(name, params);
    }
  }

  goBack() {
    if (navigationRef.canGoBack()) {
      navigationRef.goBack();
    }
  }

  reset(name: keyof RootStackParamList) {
    if (navigationRef.isReady()) {
      navigationRef.reset({
        index: 0,
        routes: [{ name }],
      });
    }
  }
}

export default new NavigationService();
