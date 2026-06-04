import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ResumoScreen from '../screens/ResumoScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3498DB',
        headerShown: false,
      }}>
      <Tab.Screen name="Gastos" component={HomeScreen} />
      <Tab.Screen name="Resumo" component={ResumoScreen} />
    </Tab.Navigator>
  );
}