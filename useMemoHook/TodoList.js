import { View, Text, StyleSheet } from 'react-native';
import { useMemo } from 'react';
import { filterTodos } from './utils';

export default function TodoList({ todos, tab, theme }) {
  const visibleTodos = useMemo(
    () => filterTodos(todos, tab),
    [todos, tab]
  );

  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark && styles.darkContainer]}>
      <Text style={[styles.note, isDark && styles.darkText]}>
        Note: filterTodos is artificially slow
      </Text>

      {visibleTodos.map(todo => (
        <Text
          key={todo.id}
          style={[styles.todo, isDark && styles.darkText]}
        >
          {todo.completed ? `✔ ${todo.text}` : todo.text}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    backgroundColor: '#fff',
  },

  darkContainer: {
    backgroundColor: '#222',
  },

  note: {
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#000',
  },

  todo: {
    paddingVertical: 4,
    color: '#000',
  },

  darkText: {
    color: '#fff',
  },
});
