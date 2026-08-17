import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import BrowseScreen from '../screens/BrowseScreen';
import ViewsScreen from '../screens/ViewsScreen';
import AccountScreen from '../screens/AccountScreen';
import IdeaDetailScreen from '../screens/IdeaDetailScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import AdminScreen from '../screens/AdminScreen';
import CategoryIdeasScreen from '../screens/CategoryIdeasScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const tabIcon = (name: string) =>
  ({ color, size }: { color: string; size: number }) =>
    <Text style={{ fontSize: size - 2, color }}>{name}</Text>;

/* eslint-disable @typescript-eslint/no-explicit-any */
const S = (c: React.FC<any>) => c as React.ComponentType<{}>;

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerStyle: { backgroundColor: '#f5f0e8' }, headerTintColor: '#4a3000' }}
    >
      <Stack.Screen name="Home" component={S(HomeScreen)} options={{ title: 'MyHalfbakery' }} />
      <Stack.Screen name="IdeaDetail" component={S(IdeaDetailScreen)} options={{ title: 'Idea' }} />
      <Stack.Screen name="UserProfile" component={S(UserProfileScreen)} options={{ title: 'Profile' }} />
      <Stack.Screen
        name="CategoryIdeas"
        component={S(CategoryIdeasScreen)}
        options={({ route }: any) => ({ title: route.params?.categoryName ?? 'Category' })}
      />
    </Stack.Navigator>
  );
}

function BrowseStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerStyle: { backgroundColor: '#f5f0e8' }, headerTintColor: '#4a3000' }}
    >
      <Stack.Screen name="Browse" component={S(BrowseScreen)} options={{ title: 'Browse Ideas' }} />
      <Stack.Screen name="IdeaDetail" component={S(IdeaDetailScreen)} options={{ title: 'Idea' }} />
      <Stack.Screen name="UserProfile" component={S(UserProfileScreen)} options={{ title: 'Profile' }} />
    </Stack.Navigator>
  );
}

function ViewsStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerStyle: { backgroundColor: '#f5f0e8' }, headerTintColor: '#4a3000' }}
    >
      <Stack.Screen name="Views" component={S(ViewsScreen)} options={{ title: 'Views' }} />
      <Stack.Screen name="IdeaDetail" component={S(IdeaDetailScreen)} options={{ title: 'Idea' }} />
      <Stack.Screen name="UserProfile" component={S(UserProfileScreen)} options={{ title: 'Profile' }} />
    </Stack.Navigator>
  );
}

function AccountStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerStyle: { backgroundColor: '#f5f0e8' }, headerTintColor: '#4a3000' }}
    >
      <Stack.Screen name="Account" component={S(AccountScreen)} options={{ title: 'Account' }} />
      <Stack.Screen name="UserProfile" component={S(UserProfileScreen)} options={{ title: 'Profile' }} />
      <Stack.Screen name="Admin" component={S(AdminScreen)} options={{ title: 'Admin Panel' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#f5f0e8', borderTopColor: '#e0d0a0' },
        tabBarActiveTintColor: '#c07000',
        tabBarInactiveTintColor: '#aaa',
      }}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home', tabBarIcon: tabIcon('🏠') }} />
      <Tab.Screen name="BrowseTab" component={BrowseStack} options={{ title: 'Browse', tabBarIcon: tabIcon('🔍') }} />
      <Tab.Screen name="ViewsTab" component={ViewsStack} options={{ title: 'Views', tabBarIcon: tabIcon('📋') }} />
      <Tab.Screen name="AccountTab" component={AccountStack} options={{ title: 'Account', tabBarIcon: tabIcon('👤') }} />
    </Tab.Navigator>
  );
}
