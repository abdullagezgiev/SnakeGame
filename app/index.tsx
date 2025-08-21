import { View } from 'react-native';
import GameScreen from './game';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: '#f0f0f0' }}>
            <GameScreen />
        </View>
    </GestureHandlerRootView>
  );
}