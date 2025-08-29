/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import RootStack from './navigation/RootStack';
import { ThemeProvider, useAppTheme } from './theme/theme';

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const { navTheme, mode,toggleTheme } = useAppTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: navTheme.colors.background }}>
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={navTheme.colors.background} />
      <Pressable onPress={() => {toggleTheme()}} style={{position:"absolute",top:40,right:20,zIndex:1000,padding:16,borderRadius:100,backgroundColor:navTheme.colors.card}}>
        {mode === 'dark' ? <Text style={{fontSize:24}}>☀️</Text> : <Text style={{fontSize:24}}>🌙</Text>}
      </Pressable>
      <NavigationContainer theme={navTheme}>
        <RootStack />
      </NavigationContainer>
    </SafeAreaView>
  );
}

export default App;
