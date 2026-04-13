import {
  View, Text, TouchableOpacity,
  FlatList, StyleSheet,
} from 'react-native';
import { useTodos } from '../../context/TodoContext';

export default function CompletedScreen() {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  const completedTodos = todos.filter(t => t.done);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ Completed</Text>
      <Text style={styles.subtitle}>{completedTodos.length} task{completedTodos.length !== 1 ? 's' : ''} done</Text>

      <FlatList
        data={completedTodos}
        keyExtractor={item => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nothing completed yet. Get to work! 💪</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.todoItem}
            onPress={() => toggleTodo(item.id)}
            onLongPress={() => deleteTodo(item.id)}
          >
            <Text style={styles.todoText}>✓  {item.text}</Text>
            <Text style={styles.hintText}>Tap to restore · Hold to delete</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
    marginTop: 4,
  },
  todoItem: {
    backgroundColor: '#f0fdf4',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  todoText: {
    fontSize: 16,
    color: '#166534',
    textDecorationLine: 'line-through',
  },
  hintText: {
    fontSize: 11,
    color: '#bbb',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#aaa',
    marginTop: 60,
    fontSize: 15,
  },
});