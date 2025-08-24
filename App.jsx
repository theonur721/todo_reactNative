import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Switch,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { lightTheme, darkTheme } from './src/constants/themes';
import TodoItem from './src/components/TodoItem';
import { saveTodos, loadTodos } from './src/storage/storage';

const App = () => {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });

  useEffect(() => {
    const fetchTodos = async () => {
      const storedTodos = await loadTodos();
      setTodos(storedTodos);
    };
    fetchTodos();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  // todo ekle
  const addTodo = () => {
    if (text.trim() === '') return;
    setTodos([
      ...todos,
      {
        id: Date.now().toString(),
        text,
        completed: false,
      },
    ]);
    setText('');
  };

  // todo sil
  const deleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // todo tamamlandı olarak işaretle
  const toggleComplete = id => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const styles = getStyles(theme);

  return (
    <SafeAreaView style={styles.safecontainer}>
      <View style={styles.container}>
        <View style={styles.switchContainer}>
          <Switch
            value={isDark}
            onValueChange={() => setIsDark(!isDark)}
            thumbColor={isDark ? '#BB86FC' : '#4A90E2'}
          />
        </View>

        <Text style={styles.title}>Welcome to Todo App !</Text>

        <View style={styles.filterContainer}>
          <TouchableOpacity
            onPress={() => setFilter('all')}
            style={[
              styles.filterButton,
              filter === 'all' && styles.activeFilter,
            ]}
          >
            <Text style={styles.filterText}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('active')}
            style={[
              styles.filterButton,
              filter === 'active' && styles.activeFilter,
            ]}
          >
            <Text style={styles.filterText}>Active</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFilter('completed')}
            style={[
              styles.filterButton,
              filter === 'completed' && styles.activeFilter,
            ]}
          >
            <Text style={styles.filterText}>Completed</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputcontainer}>
          <TextInput
            style={styles.input}
            placeholder="enter todo"
            placeholderTextColor={theme.text}
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity onPress={addTodo} style={styles.addbtn}>
            <Text style={styles.addtext}>Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          keyExtractor={item => item.id}
          data={filteredTodos}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              removeTodo={() => deleteTodo(item.id)}
              toggleComplete={toggleComplete}
              theme={theme}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default App;

const getStyles = theme =>
  StyleSheet.create({
    safecontainer: {
      flex: 1,
    },
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: theme.background,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.text,
      textAlign: 'center',
    },
    inputcontainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 20,
    },
    input: {
      flex: 1,
      padding: 10,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.inputBg,
      color: theme.text,
      borderRadius: 5,
      fontSize: 18,
    },
    addbtn: {
      padding: 10,
      backgroundColor: theme.buttonBg,
      borderRadius: 5,
      marginLeft: 10,
    },
    addtext: {
      fontSize: 18,
      color: theme.buttonText,
    },
    switchContainer: {
      alignItems: 'flex-end',
      marginBottom: 10,
    },
    filterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 10,
      marginBottom: 10,
    },
    filterButton: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 6,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    filterText: {
      color: theme.text,
      fontSize: 16,
    },
    activeFilter: {
      backgroundColor: theme.buttonBg,
    },
  });
