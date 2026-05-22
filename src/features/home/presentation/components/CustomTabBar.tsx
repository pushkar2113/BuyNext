/* eslint-disable react-native/no-inline-styles */
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { images } from '../../../../assets';
import AppImage from '../../../../core/components/AppImage';
import { ROUTES } from '../../../../core/navigation/navigation';

export const CustomTabBar = ({ state, navigation }: BottomTabBarProps) => {
  const routes = state.routes;

  const renderTab = (route: any, index: number) => {
    const isFocused = state.index === index;

    return (
      <TouchableOpacity
        key={route.key}
        style={styles.tab}
        onPress={() => navigation.navigate(route.name)}
      >
        <AppImage
          source={getIcon(route.name)}
          style={{
            tintColor: isFocused ? '#4A90E2' : 'gray',
            height: 22,
            width: 22,
          }}
        />
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground
      source={images.icMenuBg}
      style={styles.bg}
      resizeMode="stretch"
    >
      <View style={styles.container}>
        {/* LEFT SIDE (2 rows) */}
        {/* <View style={styles.sideContainer}> */}
        <View style={styles.row}>
          {/* <Spacing hSpace={5} /> */}
          {renderTab(routes[0], 0)} {/* Home */}
          {renderTab(routes[1], 1)} {/* Fav */}
          {/* <Spacing hSpace={30} /> */}
        </View>

        <View style={styles.row}>
          {/* <Spacing hSpace={30} /> */}
          {renderTab(routes[3], 3)} {/* Notification */}
          {renderTab(routes[4], 4)} {/* Profile */}
          {/* <Spacing hSpace={5} /> */}
        </View>
        {/* </View> */}

        {/* CENTER BUTTON */}
        <TouchableOpacity
          style={styles.centerButton}
          onPress={() => navigation.navigate(routes[2].name)}
        >
          <AppImage
            source={images.icBag}
            style={{ tintColor: '#fff', height: 22, width: 22 }}
          />
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

const getIcon = (routeName: string) => {
  switch (routeName) {
    case ROUTES.HOME:
      return images.icHome;
    case ROUTES.FAV:
      return images.icHeart;
    case ROUTES.NOTIFICATION:
      return images.icNotification;
    case ROUTES.PROFILE:
      return images.icUser;
    default:
      return images.icBag;
  }
};

const styles = StyleSheet.create({
  bg: {
    width: '100%',
    height: 100,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,

    flex: 1,
  },

  sideContainer: {
    // width: '100%',
    flexDirection: 'column',
    paddingHorizontal: 30,
    // 👇 space between rows
    justifyContent: 'space-between',
    height: 60,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40, // 👈 modern RN
  },

  tab: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  centerButton: {
    position: 'absolute',
    // 👇 perfectly centered
    top: -5,
    left: '50%',
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
});
