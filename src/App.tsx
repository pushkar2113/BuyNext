import { Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { fonts } from './assets';

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text style={{ fontFamily: fonts.extraBold }}>Extra Bold </Text>
          <Text style={{ fontFamily: fonts.bold }}>Bold </Text>
          <Text style={{ fontFamily: fonts.semiBold }}>Semibold </Text>
          <Text style={{ fontFamily: fonts.medium }}>Medium </Text>
          <Text style={{ fontFamily: fonts.regular }}>Regular </Text>
          <Text style={{ fontFamily: fonts.light }}>My App </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;
