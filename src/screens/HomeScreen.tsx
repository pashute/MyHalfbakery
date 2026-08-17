// Filename: HomeScreen.tsx
// Version: 0.2.0
// Home screen showing recent ideas grouped by major category; empty state when no IA data

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { Idea } from '../types';
import IdeaCard from '../components/IdeaCard';

interface Props {
  navigation: any;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { ideas, isLoadingIdeas } = useApp();

  const majorCategories = CATEGORIES.slice(0, 3);

  const getRecentForCategory = (categoryId: string): Idea[] =>
    ideas
      .filter((i) => i.categoryId === categoryId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 3);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>MyHalfbakery</Text>
      <Text style={styles.subtitle}>Half-baked ideas for a better world</Text>

      {isLoadingIdeas ? (
        <View style={styles.emptyBox}>
          <ActivityIndicator size="large" color="#c07000" />
          <Text style={styles.emptyText}>Loading ideas from the Internet Archive…</Text>
        </View>
      ) : ideas.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No ideas yet</Text>
          <Text style={styles.emptyText}>
            Ideas will appear here once they are loaded from the halfbakery.com Internet Archive.
            {'\n\n'}Check back soon, or help build the archive integration!
          </Text>
        </View>
      ) : (
        majorCategories.map((cat) => {
          const catIdeas = getRecentForCategory(cat.id);
          return (
            <View key={cat.id} style={styles.section}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('CategoryIdeas', { categoryId: cat.id, categoryName: cat.name })
                }
                style={styles.sectionHeader}
              >
                <Text style={styles.sectionTitle}>{cat.name}</Text>
                <Text style={styles.seeAll}>See all →</Text>
              </TouchableOpacity>
              {catIdeas.length === 0 ? (
                <Text style={styles.emptyCat}>No ideas in this category yet.</Text>
              ) : (
                catIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onPress={() => navigation.navigate('IdeaDetail', { ideaId: idea.id })}
                  />
                ))
              )}
            </View>
          );
        })
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8', padding: 12 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#4a3000', marginTop: 8, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#7a6030', marginBottom: 16, textAlign: 'center' },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#4a3000' },
  seeAll: { fontSize: 14, color: '#c07000' },
  emptyCat: { color: '#999', fontStyle: 'italic' },
  emptyBox: { alignItems: 'center', marginTop: 60, paddingHorizontal: 24 },
  emptyTitle: { fontSize: 22, fontWeight: '600', color: '#4a3000', marginBottom: 12, textAlign: 'center' },
  emptyText: { fontSize: 15, color: '#7a6030', textAlign: 'center', lineHeight: 22 },
});

export default HomeScreen;
