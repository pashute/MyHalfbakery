import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { Idea, IdeaSortOrder } from '../types';
import IdeaCard from '../components/IdeaCard';

interface Props {
  route: { params: { userId: string } };
  navigation: any;
}

const UserProfileScreen: React.FC<Props> = ({ route, navigation }) => {
  const { userId } = route.params;
  const { users, ideas, currentUser } = useApp();
  const [sortOrder, setSortOrder] = useState<IdeaSortOrder>('recent');

  const user = users.find((u) => u.id === userId);
  if (!user) return <Text style={{ margin: 20 }}>User not found.</Text>;

  const userIdeas: Idea[] = ideas
    .filter((i) => i.authorId === userId)
    .sort((a, b) => {
      if (sortOrder === 'votes') return b.votes - a.votes;
      if (sortOrder === 'feelings') return b.feelingVotes.love - a.feelingVotes.love;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.displayName[0].toUpperCase()}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.displayName}>{user.displayName}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          {user.isFormer && <Text style={styles.formerBadge}>Former baker</Text>}
          {user.isAdmin && <Text style={styles.adminBadge}>Admin</Text>}
        </View>
      </View>

      <Text style={styles.bio}>{user.bio}</Text>
      <Text style={styles.joined}>Joined {new Date(user.joinedAt).toLocaleDateString()}</Text>

      <Text style={styles.sectionTitle}>Ideas ({userIdeas.length})</Text>

      {/* Sort */}
      <View style={styles.sortRow}>
        {(['recent', 'votes', 'feelings'] as IdeaSortOrder[]).map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.sortBtn, sortOrder === s && styles.sortBtnSelected]}
            onPress={() => setSortOrder(s)}
          >
            <Text style={[styles.sortBtnText, sortOrder === s && styles.sortBtnTextSelected]}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {userIdeas.map((idea) => (
        <IdeaCard
          key={idea.id}
          idea={idea}
          onPress={() => navigation.navigate('IdeaDetail', { ideaId: idea.id })}
        />
      ))}

      {userIdeas.length === 0 && (
        <Text style={styles.empty}>No ideas yet.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8', padding: 16 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#c07000', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  profileInfo: { flex: 1 },
  displayName: { fontSize: 22, fontWeight: 'bold', color: '#2a1800' },
  username: { fontSize: 14, color: '#7a6030' },
  formerBadge: { fontSize: 12, color: '#888', fontStyle: 'italic', marginTop: 2 },
  adminBadge: { fontSize: 12, color: '#c07000', fontWeight: '600', marginTop: 2 },
  bio: { fontSize: 14, color: '#5a4020', marginBottom: 6 },
  joined: { fontSize: 12, color: '#aaa', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#4a3000', marginBottom: 8 },
  sortRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  sortBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: '#e0d8c8' },
  sortBtnSelected: { backgroundColor: '#4a3000' },
  sortBtnText: { color: '#4a3000', fontSize: 13 },
  sortBtnTextSelected: { color: '#fff' },
  empty: { textAlign: 'center', color: '#999', marginTop: 20 },
});

export default UserProfileScreen;
