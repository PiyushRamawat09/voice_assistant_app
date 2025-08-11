import './global.css';
import React, { useEffect } from 'react';
import AppNavigation from './src/navigation';
import { SafeAreaView, StatusBar } from 'react-native';

const App = () => {
  return (
    <SafeAreaView className="flex-1">
      <StatusBar
        barStyle={'dark-content'}
        translucent={false}
        backgroundColor={'white'}
      />
      <AppNavigation />
    </SafeAreaView>
  );
};

export default App;
