import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'TODOS';

export const saveTodos = async todos => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.log('Hata - Kaydetme:', error);
  }
};

export const loadTodos = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.log('Hata - Yükleme:', error);
    return [];
  }
};
