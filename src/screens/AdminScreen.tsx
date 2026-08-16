import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { User } from '../types';

interface Props {
  navigation: any;
}

const AdminScreen: React.FC<Props> = ({ navigation }) => {
  const { currentUser, users, setFormerUser } = useApp();

  if (!currentUser?.isAdmin) {
    return (
      <View style={styles.container}>
        <Text style={styles.denied}>Access denied. Admin only.</Text>
      </View>
    );
  }

  const nonAdminUsers = users.filter((u) => !u.isAdmin);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Panel</Text>
      <Text style={styles.subtitle}>Manage users and former bakers</Text>

      <FlatList
        data={nonAdminUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.userRow}>
            <View style={styles.userInfo}>
              <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { userId: item.id })}>
                <Text style={styles.username}>{item.displayName}</Text>
                <Text style={styles.handle}>@{item.username}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.formerToggle}>
              <Text style={styles.formerLabel}>Former</Text>
              <Switch
                value={item.isFormer}
                onValueChange={(val) => setFormerUser(item.id, val)}
                trackColor={{ false: '#ccc', true: '#c07000' }}
                thumbColor={item.isFormer ? '#fff' : '#f4f3f4'}
              />
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8', padding: 16 },
  denied: { textAlign: 'center', marginTop: 40, color: '#c00', fontSize: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2a1800', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#7a6030', marginBottom: 16 },
  userRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  userInfo: { flex: 1 },
  username: { fontSize: 16, fontWeight: '600', color: '#2a1800' },
  handle: { fontSize: 13, color: '#7a6030' },
  formerToggle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  formerLabel: { fontSize: 13, color: '#4a3000' },
  separator: { height: 1, backgroundColor: '#e0d0a0' },
});

export default AdminScreen;
