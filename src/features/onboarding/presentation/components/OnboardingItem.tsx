import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

import { Text } from 'react-native-gesture-handler';

import AppImage from '../../../../core/components/AppImage';
import { textStyles } from '../../../../core/theme';

const { width } = Dimensions.get('window');

type OnBoardingProps = {
  image: any;
  title: string;
  subtitle: string;
};

const OnboardingItem = ({ image, title, subtitle }: OnBoardingProps) => {
  return (
    <View style={styles.container}>
      <AppImage source={image} height={500} width={400} />

      <View style={styles.textParent}>
        <Text style={[textStyles.titleLarge, styles.title]}>{title}</Text>

        <Text style={[textStyles.bodyMedium, styles.subtitle]}>{subtitle}</Text>
      </View>
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    width,
    // alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    // backgroundColor: 'red',
  },

  textParent: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  title: {
    marginTop: 24,
    // textAlign: 'center',
    lineHeight: 40,
  },

  subtitle: {
    width: '80%',
    marginTop: 12,
    // textAlign: 'center',
    color: 'grey',
  },
});
