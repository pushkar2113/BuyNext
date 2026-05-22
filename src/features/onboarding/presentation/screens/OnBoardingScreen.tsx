import React, { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useDispatch } from 'react-redux';
import AppButton from '../../../../core/components/AppButton';
import { SCREEN_WIDTH } from '../../../../core/constants/appConstants';
import { setOnboardingDone } from '../../../../core/storage/authStorage';
import { colors } from '../../../../core/theme';
import { AppDispatch } from '../../../../store/rootStore';
import { setOnboardingCompleted } from '../../../auth/presentation/redux/authSlice';
import { onboardingData } from '../../data/models/onboardingData';
import OnboardingItem from '../components/OnboardingItem';

const OnBoardingScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        horizontal
        pagingEnabled
        // contentContainerStyle={{ flexGrow: 1 }}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        onMomentumScrollEnd={event => {
          const index = Math.round(
            event.nativeEvent.contentOffset.x / SCREEN_WIDTH,
          );
          setActiveIndex(index);
        }}
        renderItem={({ item }) => {
          return (
            <OnboardingItem
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
            />
          );
        }}
      />
      <View style={styles.bottomView}>
        <DotsContainer index={activeIndex} />
        <AppButton
          title={activeIndex === 2 ? 'Get Started' : 'Next'}
          containerStyle={styles.button}
          onPress={async function (): Promise<void> {
            console.log('Button pressed, activeIndex:', activeIndex);
            if (activeIndex === 2) {
              await setOnboardingDone();
              dispatch(setOnboardingCompleted());
              // navigation.navigate(ROUTES.AUTH_STACK, {
              //   screen: ROUTES.LOGIN,
              // });
            } else {
              flatListRef?.current?.scrollToIndex({
                index: activeIndex + 1,
                animated: true,
              });
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

type Props = {
  index: number;
};

const DotsContainer = ({ index }: Props) => {
  return (
    <View style={styles.indicatorParent}>
      <View style={index === 0 ? styles.activeIndicator : styles.indicator} />
      <View style={index === 1 ? styles.activeIndicator : styles.indicator} />
      <View style={index === 2 ? styles.activeIndicator : styles.indicator} />
    </View>
  );
};

export default OnBoardingScreen;

const styles = StyleSheet.create({
  button: { height: 40, paddingHorizontal: 32, borderRadius: 30 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  bottomView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  indicatorParent: { flexDirection: 'row', marginLeft: 10 },
  indicator: {
    width: 8,
    height: 5,
    marginHorizontal: 4,
    // paddingBottom: 24,
    borderRadius: 2,
    backgroundColor: colors.textSecondary,
  },
  activeIndicator: {
    width: 35,
    height: 5,
    // paddingBottom: 24,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
});
