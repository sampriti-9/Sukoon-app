import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from 'react-native';

const libraryItems = [
  {
    id: '1',
    type: 'Comic',
    title: 'The Adventures of Tintin',
    link: 'https://getcomics.org/', // Replace with actual link
  },
  {
    id: '2',
    type: 'Comic',
    title: 'Marvel Heroes',
    link: 'https://centurypast.org/books-fiction-directory/youth/',
  },
  {
    id: '3',
    type: 'Novel',
    title: 'Pride and Prejudice',
    link: 'https://www.gutenberg.org/cache/epub/24869/pg24869-images.html',
  },
  {
    id: '4',
    type: 'Novel',
    title: 'Sherlock Holmes',
    link: 'https://www.matrubharti.com/book/read/content/19968503/you-are-what-my-heart-desires-by-anushri-kadam',
  },
];

const Library = () => {
  const openPDF = async (url: string) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      alert(`Unable to open link: ${url}`);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📚 Sukoon Library</Text>

      {libraryItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.card}
          onPress={() => openPDF(item.link)}
        >
          <Text style={styles.cardType}>{item.type === 'Comic' ? '🦸 Comic Book' : '📖 Novel'}</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardLink}>Tap to Read ➡️</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3E5F5',
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6A1B9A',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#E1BEE7',
    padding: 14,
    borderRadius: 12,
    marginVertical: 8,
  },
  cardType: {
    fontSize: 16,
    color: '#4A148C',
    fontWeight: 'bold',
  },
  cardTitle: {
    fontSize: 18,
    marginTop: 6,
    color: '#6A1B9A',
  },
  cardLink: {
    marginTop: 8,
    color: '#4E342E',
    fontWeight: '600',
  },
});

export default Library;
