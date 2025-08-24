import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

const TodoItem = ({ removeTodo, item, toggleComplete, theme }) => {
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => toggleComplete(item.id)}>
        <Text style={[styles.title, item.completed && styles.completed]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={removeTodo} style={styles.removebtn}>
        <Text style={styles.removetext}>Remove</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoItem;

const getStyles = theme =>
  StyleSheet.create({
    container: {
      marginTop: 20,
    },
    title: {
      fontSize: 24,
      backgroundColor: theme.taskBg,
      padding: 8,
      borderRadius: 5,
      width: '100%',
      fontWeight: '500',
      color: theme.text,
    },
    completed: {
      textDecorationLine: 'line-through',
      color: theme.completed,
    },
    removebtn: {
      backgroundColor: theme.removeBtn,
      padding: 10,
      borderRadius: 5,
      alignSelf: 'flex-end',
      marginTop: 5,
    },
    removetext: {
      color: theme.buttonText,
      fontSize: 16,
    },
  });
