// Filename: BrowseScreen.tsx
// Version: 0.2.0
// Browse screen: filter ideas by category/subcategory with loading/empty state
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Idea, IdeaSortOrder } from '../types';
import IdeaCard from '../components/IdeaCard';

interface Props {
  navigation: any;
}

const BrowseScreen: React.FC<Props> = ({ navigation }) => {
  const { ideas, isLoadingIdeas } = useApp();
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [selectedSub, setSelectedSub] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<IdeaSortOrder>('recent');

  const category = CATEGORIES.find((c) => c.id === selectedCat);

  const filteredIdeas: Idea[] = ideas
    .filter((i) => {
      if (selectedSub) return i.subcategoryId === selectedSub;
      if (selectedCat) return i.categoryId === selectedCat;
      return true;
    })
    .sort((a, b) => {
      if (sortOrder === 'votes') return b.votes - a.votes;
      if (sortOrder === 'feelings') return b.feelingVotes.love - a.feelingVotes.love;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <View style={styles.container}>
      {/* Category pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
        <TouchableOpacity
          style={[styles.catPill, !selectedCat && styles.catPillSelected]}
          onPress={() => { setSelectedCat(null); setSelectedSub(null); }}
        >
          <Text style={[styles.catPillText, !selectedCat && styles.catPillTextSelected]}>All</Text>
        </TouchableOpacity>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c.id}
            style={[styles.catPill, selectedCat === c.id && styles.catPillSelected]}
            onPress={() => { setSelectedCat(c.id); setSelectedSub(null); }}
          >
            <Text style={[styles.catPillText, selectedCat === c.id && styles.catPillTextSelected]}>{c.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Subcategory pills */}
      {category && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subRow}>
          <TouchableOpacity
            style={[styles.subPill, !selectedSub && styles.subPillSelected]}
            onPress={() => setSelectedSub(null)}
          >
            <Text style={styles.subPillText}>All {category.name}</Text>
          </TouchableOpacity>
          {category.subcategories.map((s) => (
            <TouchableOpacity
              key={s.id}
              style={[styles.subPill, selectedSub === s.id && styles.subPillSelected]}
              onPress={() => setSelectedSub(s.id)}
            >
              <Text style={styles.subPillText}>{s.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Sort buttons */}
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
        data={filteredIdeas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <IdeaCard
            idea={item}
            onPress={() => navigation.navigate('IdeaDetail', { ideaId: item.id })}
          />
        )}
        ListEmptyComponent={
          isLoadingIdeas ? (
            <View style={styles.emptyBox}>
              <ActivityIndicator size="large" color="#c07000" />
              <Text style={styles.empty}>Loading from Internet Archive…</Text>
            </View>
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.empty}>No ideas available yet.</Text>
              <Text style={styles.emptySub}>Data will be loaded from the halfbakery.com Internet Archive.</Text>
            </View>
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8' },
  catRow: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 4 },
  catPill: { backgroundColor: '#e0d8c8', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8 },
  catPillSelected: { backgroundColor: '#c07000' },
  catPillText: { color: '#4a3000', fontSize: 14 },
  emptyBox: { alignItems: 'center', paddingTop: 40 },
  emptySub: { fontSize: 13, color: '#aaa', textAlign: 'center', paddingHorizontal: 24, marginTop: 6 },
  catPillTextSelected: { color: '#fff', fontWeight: '600' },
  subRow: { paddingHorizontal: 12, paddingBottom: 4 },
  subPill: { backgroundColor: '#f0e8d8', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, marginRight: 6, borderWidth: 1, borderColor: '#c8b880' },
  subPillSelected: { backgroundColor: '#e09000', borderColor: '#e09000' },
  subPillText: { color: '#4a3000', fontSize: 13 },
  sortRow: { flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 8, gap: 8 },
  sortBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: '#e0d8c8' },
  sortBtnSelected: { backgroundColor: '#4a3000' },
  sortBtnText: { color: '#4a3000', fontSize: 13 },
  sortBtnTextSelected: { color: '#fff' },
  empty: { textAlign: 'center', marginTop: 40, color: '#999' },
});

export default BrowseScreen;
