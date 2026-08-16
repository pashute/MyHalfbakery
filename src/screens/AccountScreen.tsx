import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useApp } from '../context/AppContext';

interface Props {
  navigation: any;
}

const AccountScreen: React.FC<Props> = ({ navigation }) => {
  const { currentUser, isAuthenticated, users, login, logout } = useApp();

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Sign In</Text>
        <Text style={styles.subtitle}>Choose an account to sign in as (demo mode)</Text>
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.userBtn} onPress={() => login(item)}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.displayName[0]}</Text>
              </View>
              <View>
                <Text style={styles.name}>{item.displayName}</Text>
                <Text style={styles.handle}>@{item.username}</Text>
                {item.isAdmin && <Text style={styles.adminTag}>Admin</Text>}
                {item.isFormer && <Text style={styles.formerTag}>Former baker</Text>}
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{currentUser!.displayName[0]}</Text>
        </View>
        <View>
          <Text style={styles.name}>{currentUser!.displayName}</Text>
          <Text style={styles.handle}>@{currentUser!.username}</Text>
          {currentUser!.isAdmin && <Text style={styles.adminTag}>Admin</Text>}
        </View>
      </View>
      <TouchableOpacity
        style={styles.profileLink}
        onPress={() => navigation.navigate('UserProfile', { userId: currentUser!.id })}
      >
        <Text style={styles.profileLinkText}>View my ideas →</Text>
      </TouchableOpacity>
      {currentUser!.isAdmin && (
        <TouchableOpacity
          style={styles.adminLink}
          onPress={() => navigation.navigate('Admin')}
        >
          <Text style={styles.adminLinkText}>Admin Panel →</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2a1800', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#7a6030', marginBottom: 16 },
  userBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fffdf6', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#e0d0a0' },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#c07000', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  name: { fontSize: 16, fontWeight: '600', color: '#2a1800' },
  handle: { fontSize: 13, color: '#7a6030' },
  adminTag: { fontSize: 12, color: '#c07000', fontWeight: '600' },
  formerTag: { fontSize: 12, color: '#888', fontStyle: 'italic' },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fffdf6', borderRadius: 10, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#e0d0a0' },
  profileLink: { padding: 14, backgroundColor: '#e8dcc8', borderRadius: 8, marginBottom: 8 },
  profileLinkText: { color: '#4a3000', fontWeight: '600', fontSize: 15 },
  adminLink: { padding: 14, backgroundColor: '#ffd080', borderRadius: 8, marginBottom: 16 },
  adminLinkText: { color: '#3a2000', fontWeight: '600', fontSize: 15 },
  logoutBtn: { padding: 14, backgroundColor: '#c0392b', borderRadius: 8, alignItems: 'center' },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default AccountScreen;
