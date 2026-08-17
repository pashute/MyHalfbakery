import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { Idea, IdeaSortOrder } from '../types';
import IdeaCard from '../components/IdeaCard';

interface Props {
  route: { params: { categoryId: string; categoryName: string } };
  navigation: any;
}

const CategoryIdeasScreen: React.FC<Props> = ({ route, navigation }) => {
  const { categoryId, categoryName } = route.params;
  const { ideas } = useApp();
  const [sortOrder, setSortOrder] = useState<IdeaSortOrder>('recent');

  const filtered = ideas
    .filter((i) => i.categoryId === categoryId)
    .sort((a, b) => {
      if (sortOrder === 'votes') return b.votes - a.votes;
      if (sortOrder === 'feelings') return b.feelingVotes.love - a.feelingVotes.love;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <View style={styles.container}>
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
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <IdeaCard idea={item} onPress={() => navigation.navigate('IdeaDetail', { ideaId: item.id })} />
        )}
        contentContainerStyle={{ padding: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No ideas in this category.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8' },
  sortRow: { flexDirection: 'row', gap: 8, padding: 12 },
  sortBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: '#e0d8c8' },
  sortBtnSelected: { backgroundColor: '#4a3000' },
  sortBtnText: { color: '#4a3000', fontSize: 13 },
  sortBtnTextSelected: { color: '#fff' },
  empty: { textAlign: 'center', marginTop: 40, color: '#999' },
});

export default CategoryIdeasScreen;
