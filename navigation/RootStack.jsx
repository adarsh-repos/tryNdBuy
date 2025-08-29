import ProfileUploadScreen from "../screens/ProfileUploadScreen";
import SplashScreen from "../screens/SplashScreen";
import { createStackNavigator } from '@react-navigation/stack';
import ModelScreen from "../screens/ModelScreen";

const Stack = createStackNavigator();

const RootStack = () => {
  return <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="ProfileUpload" component={ProfileUploadScreen} />
    <Stack.Screen name="Model" component={ModelScreen} />
  </Stack.Navigator>;
};

export default RootStack;