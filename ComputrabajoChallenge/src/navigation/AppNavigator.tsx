//#region Dependencies
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home/ui/HomeScreen';
import DetailScreen from '../screens/Detail/ui/DetailScreen';
import FavoritesScreen from '../screens/Favorites/ui/FavoritesScreen';
import { Job } from '../types/jobs.models';
//#endregion

//#region Types
export type RootStackParamList = {
    Home: undefined;
    Detail: {
        job: Job;
    };
    Favorites: undefined;
};
//#endregion

const Stack =
    createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    //#region Render
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false
                }}
            >
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                />
                <Stack.Screen
                    name="Detail"
                    component={DetailScreen}
                />
                <Stack.Screen
                    name="Favorites"
                    component={FavoritesScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
    //#endregion
}