import React, { useState } from 'react';
import { Text, View, FlatList, TextInput, StyleSheet } from 'react-native';

// Hardcoded contacts data
const contacts = [
  { id: '1', name: 'Wei Zhang', phone: '888-1001' },
  { id: '2', name: 'Yuki Tanaka', phone: '888-1002' },
  { id: '3', name: 'Minji Kim', phone: '888-1003' },
  { id: '4', name: 'Hao Chen', phone: '888-1004' },
  { id: '5', name: 'Sora Suzuki', phone: '888-1005' },
  { id: '6', name: 'Jinwoo Park', phone: '888-1006' },
  { id: '7', name: 'An Nguyen', phone: '888-1007' },
  { id: '8', name: 'Arjun Patel', phone: '888-1008' },
];

export default function App() {
  // Stores search input
  const [query, setQuery] = useState('');

  // Filter contacts based on input
  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  // Render each row
  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.phone}>{item.phone}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>My Contacts</Text>

      {/* Search Bar (controlled component) */}
      <TextInput
        style={styles.input}
        placeholder="Search contacts..."
        value={query}
        onChangeText={text => setQuery(text)}
      />

      {/* Contact Count */}
      <Text style={styles.count}>
        Showing {filteredContacts.length} of {contacts.length} contacts
      </Text>

      {/* If no results */}
      {filteredContacts.length === 0 ? (
        <Text style={styles.noResults}>No contacts found</Text>
      ) : (
        <FlatList
          data={filteredContacts}
          keyExtractor={item => item.id} // unique key
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  count: {
    marginBottom: 10,
    color: 'gray',
  },
  row: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  phone: {
    color: 'gray',
  },
  noResults: {
    textAlign: 'center',
    marginTop: 20,
    color: 'red',
  },
});
