/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../../../../core/components/AppButton';
import { AppInput } from '../../../../core/components/AppInput';

import { useDispatch, useSelector } from 'react-redux';
import Spacing from '../../../../core/components/Spacing';
import navigation, { ROUTES } from '../../../../core/navigation/navigation';
import { colors, textStyles } from '../../../../core/theme';
import { AppDispatch, RootState } from '../../../../store/rootStore';
import { loginUser } from '../redux/authThunk';

const LoginScreen = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error, user } = useSelector(
    (state: RootState) => state.auth,
  );

  const email = useRef('');
  const password = useRef('');

  const handleLogin = () => {
    dispatch(
      loginUser({
        username: email.current.toLocaleLowerCase(),
        password: password.current.toLocaleLowerCase(),
      }),
    );
  };

  useEffect(() => {
    if (user) {
      navigation.navigate(ROUTES.APP_STACK);
    } else if (loading) {
      console.log('yes loading');
    }
  }, [user, loading]);

  return (
    <SafeAreaView style={styles.parent}>
      <View style={styles.topSectionParent}>
        <Text style={textStyles.titleMedium}>Hello Again!</Text>
        <Text style={[textStyles.bodyMedium, { color: 'grey' }]}>
          Welcome Back You'v been missed!
        </Text>
      </View>
      <View style={styles.midSectionParent}>
        <AppInput
          label={'Username'}
          hint={'Enter username'}
          onChangeText={text => {
            email.current = text;
          }}
        />
        <AppInput
          label={'Password'}
          hint={'Enter password'}
          onChangeText={text => {
            password.current = text;
          }}
        />
        <View style={styles.forgotPasswordSection}>
          <Text>Forgot Password ?</Text>
        </View>

        <AppButton
          title={loading ? 'Loading...' : 'Sign In'}
          containerStyle={{ borderRadius: 30, marginHorizontal: 20 }}
          onPress={function (): void {
            handleLogin();
          }}
        />
        <Spacing vSpace={10} />
        <AppButton
          title={'Sign in with Google'}
          textStyle={{ color: colors.black }}
          containerStyle={{
            borderRadius: 30,
            backgroundColor: colors.white,
            marginHorizontal: 20,
          }}
          onPress={function (): void {}}
        />
      </View>

      {error && (
        <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>
      )}

      <View style={styles.bottomSectionParent}>
        <Text style={textStyles.bodyMedium}>
          Don't have an account?{' '}
          <Text style={textStyles.bodyLarge}> Sign up for free! </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  parent: {
    padding: 10,
    flex: 1,
  },
  topSectionParent: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingTop: 20,
  },

  midSectionParent: {
    flexDirection: 'column',
    paddingTop: 40,
    flex: 1,
  },
  bottomSectionParent: {
    flexDirection: 'column',
    marginTop: 'auto',
    alignItems: 'center',
  },
  forgotPasswordSection: {
    alignSelf: 'flex-end',
    padding: 20,
  },
});
