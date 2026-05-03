import AsyncStorage from '@react-native-async-storage/async-storage';

const COLLECTION = '@dailydiet:meals';

export async function mealGetAll() {
  const storage = await AsyncStorage.getItem(COLLECTION);
  return storage ? JSON.parse(storage) : [];
}

export async function mealCreate(newMeal) {
  const storedMeals = await mealGetAll();
  const storage = JSON.stringify([...storedMeals, newMeal]);
  await AsyncStorage.setItem(COLLECTION, storage);
}

export async function mealUpdate(updatedMeal) {
  const storedMeals = await mealGetAll();
  const filteredMeals = storedMeals.filter(meal => meal.id !== updatedMeal.id);
  const storage = JSON.stringify([...filteredMeals, updatedMeal]);
  await AsyncStorage.setItem(COLLECTION, storage);
}

export async function mealRemove(mealId) {
  const storedMeals = await mealGetAll();
  const filteredMeals = storedMeals.filter(meal => meal.id !== mealId);
  await AsyncStorage.setItem(COLLECTION, JSON.stringify(filteredMeals));
}