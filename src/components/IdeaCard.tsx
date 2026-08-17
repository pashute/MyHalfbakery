import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Idea } from '../types';
import { CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';

interface Props {
  idea: Idea;
  onPress: () => void;
}

const IdeaCard: React.FC<Props> = ({ idea, onPress }) => {
  const { users } = useApp();
  const author = users.find((u) => u.id === idea.authorId);
  const category = CATEGORIES.find((c) => c.id === idea.categoryId);

  const topLabel = (['possible', 'impossible', 'baked'] as const).reduce(
    (best, label) =>
      idea.labelVotes[label] > idea.labelVotes[best] ? label : best,
    'possible' as 'possible' | 'impossible' | 'baked'
  );

  const LABEL_EMOJI = { possible: '✅', impossible: '❌', baked: '🍞' };
  const hasLabelVotes = idea.labelVotes.possible > 0 || idea.labelVotes.impossible > 0 || idea.labelVotes.baked > 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.headerRow}>
        <Text style={styles.category}>{category?.name ?? ''}</Text>
        <Text style={idea.votes >= 0 ? styles.votes : styles.votesNeg}>
          {idea.votes >= 0 ? '▲' : '▼'} {Math.abs(idea.votes)}
        </Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>{idea.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{idea.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.author}>by {author?.displayName ?? 'Unknown'}</Text>
        {hasLabelVotes && (
          <Text style={styles.label}>{LABEL_EMOJI[topLabel]} {topLabel}</Text>
        )}
        <Text style={styles.comments}>💬 {idea.comments.length}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fffdf6',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0d0a0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  category: { fontSize: 12, color: '#c07000', fontWeight: '500' },
  votes: { fontSize: 13, fontWeight: '600', color: '#4a3000' },
  votesNeg: { fontSize: 13, fontWeight: '600', color: '#c0392b' },
  title: { fontSize: 16, fontWeight: '700', color: '#2a1800', marginBottom: 4 },
  description: { fontSize: 13, color: '#5a4020', marginBottom: 8 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  author: { fontSize: 12, color: '#7a6030', flex: 1 },
  label: { fontSize: 12, color: '#444' },
  comments: { fontSize: 12, color: '#888' },
});

export default IdeaCard;
