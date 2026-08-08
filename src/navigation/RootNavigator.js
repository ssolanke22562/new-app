import React, { useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, Text, SafeAreaView } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { COLORS } from '../theme/colors';

// Screens
import { HomeScreen } from '../screens/HomeScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { ServicesScreen } from '../screens/ServicesScreen';
import { BookAppointmentScreen } from '../screens/BookAppointmentScreen';
import { MyAppointmentsScreen } from '../screens/MyAppointmentsScreen';
import { TestimonialsScreen } from '../screens/TestimonialsScreen';
import { ContactScreen } from '../screens/ContactScreen';
import { DentalTipsScreen } from '../screens/DentalTipsScreen';
import { AdminScreen } from '../screens/AdminScreen';
import { PrivacyPolicyScreen } from '../screens/PrivacyPolicyScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';

// Components
import { Header } from '../components/Header';
import { QuickActions } from '../components/QuickActions';
import { Toast } from '../components/Toast';

// Lucide Icons
import { Home, Stethoscope, Calendar, Star, Menu, Info, Bookmark, HelpCircle, Lock, ShieldCheck, X } from 'lucide-react-native';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const MoreMenuModal = ({ visible, onClose, navigation }) => {
  if (!visible) return null;

  const menuItems = [
    { label: 'About Dr. Janjal & Clinic', icon: Info, target: 'AboutTab' },
    { label: 'My Appointments Tracker', icon: Bookmark, target: 'MyAppointments' },
    { label: 'Dental Health Tips & Blog', icon: HelpCircle, target: 'DentalTips' },
    { label: 'Contact Us & Emergency', icon: HelpCircle, target: 'ContactTab' },
    { label: 'Privacy Policy', icon: ShieldCheck, target: 'PrivacyPolicy' },
    { label: 'Admin Portal (PIN Protected)', icon: Lock, target: 'AdminScreen' },
  ];

  return (
    <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={styles.menuCard}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuTitle}>Clinic Navigation</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={20} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>

          {menuItems.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <TouchableOpacity
                key={idx}
                style={styles.menuItemRow}
                onPress={() => {
                  onClose();
                  navigation.navigate(item.target);
                }}
              >
                <View style={styles.menuIconCircle}>
                  <IconComp size={18} color={COLORS.primary} />
                </View>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const TabNavigator = ({ navigation }) => {
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textMuted,
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopColor: COLORS.borderLight,
            height: 62,
            paddingBottom: 8,
            paddingTop: 6,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 4,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '700',
          }
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name="ServicesTab"
          component={ServicesScreen}
          options={{
            tabBarLabel: 'Services',
            tabBarIcon: ({ color, size }) => <Stethoscope color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name="Book"
          component={BookAppointmentScreen}
          options={{
            tabBarLabel: 'Book',
            tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name="ReviewsTab"
          component={TestimonialsScreen}
          options={{
            tabBarLabel: 'Reviews',
            tabBarIcon: ({ color, size }) => <Star color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name="MoreTab"
          component={ContactScreen}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              setShowMoreMenu(true);
            }
          }}
          options={{
            tabBarLabel: 'More',
            tabBarIcon: ({ color, size }) => <Menu color={color} size={size} />,
          }}
        />
      </Tab.Navigator>

      {/* Floating Quick Action Bar */}
      <QuickActions onBookPress={() => navigation.navigate('Book')} />

      {/* More Menu Modal */}
      <MoreMenuModal
        visible={showMoreMenu}
        onClose={() => setShowMoreMenu(false)}
        navigation={navigation}
      />
    </View>
  );
};

export const RootNavigator = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);

  if (showOnboarding) {
    return <OnboardingScreen onFinish={() => setShowOnboarding(false)} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.surface }}>
      <Toast />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={({ navigation }) => ({
            header: () => (
              <Header
                onOpenAdmin={() => navigation.navigate('AdminScreen')}
                onNavigateBook={() => navigation.navigate('Book')}
              />
            )
          })}
        >
          <Stack.Screen name="MainTabs" component={TabNavigator} />
          <Stack.Screen name="AboutTab" component={AboutScreen} />
          <Stack.Screen name="MyAppointments" component={MyAppointmentsScreen} />
          <Stack.Screen name="DentalTips" component={DentalTipsScreen} />
          <Stack.Screen name="AdminScreen" component={AdminScreen} />
          <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
          <Stack.Screen name="ContactTab" component={ContactScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'flex-end',
  },
  menuCard: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 12,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceSecondary,
  },
  menuIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
  }
});
