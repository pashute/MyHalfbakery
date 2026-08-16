import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { CATEGORIES, getUserById } from '../data/mockData';
import { IdeaLabel, Feeling } from '../types';

interface Props {
  route: { params: { ideaId: string } };
  navigation: any;
}

const LABEL_EMOJI: Record<IdeaLabel, string> = {
  possible: '✅',
  impossible: '❌',
  baked: '🍞',
  none: '',
};

const FEELING_EMOJI: Record<Feeling, string> = {
  love: '❤️',
  neutral: '😐',
  dislike: '👎',
};

const IdeaDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { ideaId } = route.params;
  const { ideas, currentUser, upvoteIdea, downvoteIdea, voteLabel, voteFeeling, addComment, users } = useApp();
  const [commentText, setCommentText] = useState('');

  const idea = ideas.find((i) => i.id === ideaId);
  if (!idea) return <Text style={{ margin: 20 }}>Idea not found.</Text>;

  const author = users.find((u) => u.id === idea.authorId);
  const category = CATEGORIES.find((c) => c.id === idea.categoryId);
  const subcategory = category?.subcategories.find((s) => s.id === idea.subcategoryId);

  const handleAddComment = () => {
    if (!currentUser) {
      Alert.alert('Sign in required', 'Please sign in to comment.');
      return;
    }
    if (!commentText.trim()) return;
    addComment(ideaId, commentText.trim());
    setCommentText('');
  };

  const handleVote = (dir: 'up' | 'down') => {
    if (!currentUser) {
      Alert.alert('Sign in required', 'Please sign in to vote.');
      return;
    }
    if (dir === 'up') upvoteIdea(ideaId);
    else downvoteIdea(ideaId);
  };

  const handleLabel = (label: IdeaLabel) => {
    if (!currentUser) {
      Alert.alert('Sign in required', 'Please sign in to vote.');
      return;
    }
    voteLabel(ideaId, label);
  };

  const handleFeeling = (feeling: Feeling) => {
    if (!currentUser) {
      Alert.alert('Sign in required', 'Please sign in to vote.');
      return;
    }
    voteFeeling(ideaId, feeling);
  };

  // Simple markdown renderer (bold, headings, links stripped)
  const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('## ')) {
        return <Text key={idx} style={styles.h2}>{line.slice(3)}</Text>;
      }
      if (line.startsWith('### ')) {
        return <Text key={idx} style={styles.h3}>{line.slice(4)}</Text>;
      }
      if (line.startsWith('- ')) {
        return <Text key={idx} style={styles.li}>• {line.slice(2)}</Text>;
      }
      if (line.startsWith('> ')) {
        return (
          <View key={idx} style={styles.blockquote}>
            <Text style={styles.blockquoteText}>{line.slice(2)}</Text>
          </View>
        );
      }
      if (line.startsWith('![')) {
        // Image line — skip rendering (no network in demo)
        return null;
      }
      const boldified = line.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1');
      return <Text key={idx} style={styles.p}>{boldified}</Text>;
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Category breadcrumb */}
      <Text style={styles.breadcrumb}>
        {category?.name}{subcategory ? ` › ${subcategory.name}` : ''}
      </Text>

      {/* Title */}
      <Text style={styles.title}>{idea.title}</Text>
      <Text style={styles.description}>{idea.description}</Text>

      {/* Author */}
      <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { userId: idea.authorId })}>
        <Text style={styles.author}>by {author?.displayName ?? 'Unknown'} · {new Date(idea.createdAt).toLocaleDateString()}</Text>
      </TouchableOpacity>

      {/* Vote row */}
      <View style={styles.voteRow}>
        <TouchableOpacity style={styles.voteBtn} onPress={() => handleVote('up')}>
          <Text style={styles.voteBtnText}>▲ {idea.upvotes}</Text>
        </TouchableOpacity>
        <Text style={styles.voteScore}>{idea.votes > 0 ? '+' : ''}{idea.votes}</Text>
        <TouchableOpacity style={styles.voteBtn} onPress={() => handleVote('down')}>
          <Text style={styles.voteBtnText}>▼ {idea.downvotes}</Text>
        </TouchableOpacity>
      </View>

      {/* Label voting */}
      <Text style={styles.sectionHeader}>Label this idea:</Text>
      <View style={styles.labelRow}>
        {(['possible', 'impossible', 'baked'] as Array<'possible' | 'impossible' | 'baked'>).map((label) => (
          <TouchableOpacity key={label} style={styles.labelBtn} onPress={() => handleLabel(label)}>
            <Text style={styles.labelBtnText}>
              {LABEL_EMOJI[label]} {label} ({idea.labelVotes[label]})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Feeling voting */}
      <Text style={styles.sectionHeader}>Feelings:</Text>
      <View style={styles.feelingRow}>
        {(['love', 'neutral', 'dislike'] as Feeling[]).map((f) => (
          <TouchableOpacity key={f} style={styles.feelingBtn} onPress={() => handleFeeling(f)}>
            <Text style={styles.feelingBtnText}>
              {FEELING_EMOJI[f]} {idea.feelingVotes[f]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Details */}
      <View style={styles.detailsBox}>
        {renderMarkdown(idea.details)}
      </View>

      {/* Discussion */}
      <Text style={styles.sectionHeader}>Discussion ({idea.comments.length})</Text>
      {idea.comments.map((c) => {
        const commenter = users.find((u) => u.id === c.authorId);
        return (
          <View key={c.id} style={styles.comment}>
            <TouchableOpacity onPress={() => navigation.navigate('UserProfile', { userId: c.authorId })}>
              <Text style={styles.commentAuthor}>{commenter?.displayName ?? 'Unknown'}</Text>
            </TouchableOpacity>
            <Text style={styles.commentText}>{c.text}</Text>
            <Text style={styles.commentDate}>{new Date(c.createdAt).toLocaleDateString()}</Text>
          </View>
        );
      })}

      {/* Add comment */}
      <View style={styles.commentInput}>
        <TextInput
          style={styles.input}
          placeholder={currentUser ? 'Add a comment…' : 'Sign in to comment'}
          value={commentText}
          onChangeText={setCommentText}
          multiline
          editable={!!currentUser}
        />
        <TouchableOpacity style={styles.commentBtn} onPress={handleAddComment}>
          <Text style={styles.commentBtnText}>Post</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f0e8', padding: 16 },
  breadcrumb: { color: '#c07000', fontSize: 13, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2a1800', marginBottom: 6 },
  description: { fontSize: 16, color: '#5a4020', marginBottom: 8, fontStyle: 'italic' },
  author: { color: '#c07000', fontSize: 13, marginBottom: 12, textDecorationLine: 'underline' },
  voteRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  voteBtn: { backgroundColor: '#e0d0a0', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  voteBtnText: { color: '#4a3000', fontWeight: '600' },
  voteScore: { fontSize: 18, fontWeight: 'bold', color: '#2a1800', minWidth: 36, textAlign: 'center' },
  sectionHeader: { fontSize: 15, fontWeight: '600', color: '#4a3000', marginTop: 12, marginBottom: 6 },
  labelRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 8 },
  labelBtn: { backgroundColor: '#e8dcc8', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#c8b880' },
  labelBtnText: { color: '#3a2000', fontSize: 13 },
  feelingRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  feelingBtn: { backgroundColor: '#e8dcc8', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  feelingBtnText: { fontSize: 16 },
  detailsBox: { backgroundColor: '#fffdf6', borderRadius: 8, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#e0d0a0' },
  h2: { fontSize: 18, fontWeight: 'bold', color: '#2a1800', marginTop: 8, marginBottom: 4 },
  h3: { fontSize: 15, fontWeight: '600', color: '#4a3000', marginTop: 6, marginBottom: 2 },
  p: { fontSize: 14, color: '#3a2800', lineHeight: 21, marginBottom: 4 },
  li: { fontSize: 14, color: '#3a2800', lineHeight: 21, paddingLeft: 8 },
  blockquote: { borderLeftWidth: 3, borderLeftColor: '#c07000', paddingLeft: 10, marginVertical: 4, backgroundColor: '#fdf5e0' },
  blockquoteText: { color: '#5a4020', fontStyle: 'italic', fontSize: 14 },
  comment: { backgroundColor: '#fffdf6', borderRadius: 8, padding: 10, marginBottom: 8, borderWidth: 1, borderColor: '#e0d0a0' },
  commentAuthor: { fontWeight: '600', color: '#c07000', marginBottom: 2, textDecorationLine: 'underline' },
  commentText: { color: '#3a2800', fontSize: 14, marginBottom: 4 },
  commentDate: { color: '#aaa', fontSize: 11 },
  commentInput: { flexDirection: 'row', gap: 8, marginTop: 8 },
  input: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d0c090', borderRadius: 8, padding: 10, fontSize: 14, minHeight: 48 },
  commentBtn: { backgroundColor: '#c07000', paddingHorizontal: 16, borderRadius: 8, justifyContent: 'center' },
  commentBtnText: { color: '#fff', fontWeight: '600' },
});

export default IdeaDetailScreen;
