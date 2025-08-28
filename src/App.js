import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import NearbyStoresScreen from './screens/NearbyStoresScreen';

const App = () => {
  return (
    <SafeAreaProvider>
      <NearbyStoresScreen />
    </SafeAreaProvider>
  );
};

export default App;
