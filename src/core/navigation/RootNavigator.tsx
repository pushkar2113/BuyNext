import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initializeApp } from '../../features/auth/presentation/redux/authThunk';
import OnBoardingScreen from '../../features/onboarding/presentation/screens/OnBoardingScreen';
import { AppDispatch, RootState } from '../../store/rootStore';

import SplashScreen from '../../features/onboarding/presentation/screens/SplashScreen';
import AppStack from './AppNavigator';
import AuthStack from './AuthNavigator';
import { navigationRef } from './navigation';

export const RootNavigator = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, isInitialized, isOnboardingDone } = useSelector(
    (state: RootState) => state.auth,
  );

  useEffect(() => {
    dispatch(initializeApp());
  }, [dispatch]);

  if (!isInitialized) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer ref={navigationRef}>
      {!isOnboardingDone ? (
        <OnBoardingScreen />
      ) : user ? (
        <AppStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};
