import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PlaygroundScreen } from '~/screens/PlaygroundScreen';

export const App = () => (
  <SafeAreaProvider>
    <PlaygroundScreen />
  </SafeAreaProvider>
);
