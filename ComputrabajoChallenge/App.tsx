//#region Dependencies
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
//#endregion

export default function App() {
  //#region Render
  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
  //#endregion
}