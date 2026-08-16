import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { IdeaSortOrder, UserView, Idea } from '../types';
import IdeaCard from '../components/IdeaCard';

interface Props {
  navigation: any;
}

// Predefined system views
const DEFAULT_VIEWS: { id: string; name: string; categoryIds: string[]; sortOrder: IdeaSortOrder }[] = [
  { id: 'dv-recent', name: 'Recent', categoryIds: [], sortOrder: 'recent' },
  { id: 'dv-top', name: 'Top Voted', categoryIds: [], sortOrder: 'votes' },
  { id: 'dv-loved', name: 'Most Loved', categoryIds: [], sortOrder: 'feelings' },
];

const ViewsScreen: React.FC<Props> = ({ navigation }) => {
  const { currentUser, ideas } = useApp();
  const [activeView, setActiveView] = useState<string>('dv-recent');

  // Mock user custom views
  const userViews: UserView[] = currentUser
    ? [
        { id: 'uv1', userId: currentUser.id, name: 'My Fav Categories', categoryIds: ['cat-science', 'cat-computer'], sortOrder: 'votes' },
      ]
    : [];

  const allViews = [...DEFAULT_VIEWS, ...userViews];
  const currentViewDef = allViews.find((v) => v.id === activeView) ?? DEFAULT_VIEWS[0];

  const filteredIdeas: Idea[] = ideas
    .filter((i) => currentViewDef.categoryIds.length === 0 || currentViewDef.categoryIds.includes(i.categoryId))
    .sort((a, b) => {
      if (currentViewDef.sortOrder === 'votes') return b.votes - a.votes;
      if (currentViewDef.sortOrder === 'feelings') return b.feelingVotes.love - a.feelingVotes.love;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsRow}>
        {DEFAULT_VIEWS.map((v) => (
          <TouchableOpacity
            key={v.id}
            style={[styles.tab, activeView === v.id && styles.tabSelected]}
            onPress={() => setActiveView(v.id)}
          >
            <Text style={[styles.tabText, activeView === v.id && styles.tabTextSelected]}>{v.name}</Text>
          </TouchableOpacity>
        ))}
        {userViews.length > 0 && <View style={styles.tabDivider} />}
        {userViews.map((v) => (
          <TouchableOpacity
            key={v.id}
            style={[styles.tab, styles.tabUser, activeView === v.id && styles.tabSelected]}
            onPress={() => setActiveView(v.id)}
          >
            <Text style={[styles.tabText, activeView === v.id && styles.tabTextSelected]}>⭐ {v.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredIdeas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <IdeaCard idea={item} onPress={() => navigation.navigate('IdeaDetail', { ideaId: item.id })} />
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No ideas in this view.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8' },
  tabsRow: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 4 },
  tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#e0d8c8', marginRight: 8 },
  tabSelected: { backgroundColor: '#4a3000' },
  tabUser: { backgroundColor: '#fde8b0' },
  tabText: { color: '#4a3000', fontSize: 14 },
  tabTextSelected: { color: '#fff', fontWeight: '600' },
  tabDivider: { width: 1, backgroundColor: '#c8b880', marginHorizontal: 4, alignSelf: 'stretch' },
  empty: { textAlign: 'center', marginTop: 40, color: '#999' },
});

export default ViewsScreen;
