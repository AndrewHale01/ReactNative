import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { Ionicons } from '@expo/vector-icons';

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

type TodoResponse = {
  todos: Todo[];
};

export default function Index() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('https://dummyjson.com/todos')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load todos: ${res.status}`);
        }
        return res.json();
      })
      .then((data: TodoResponse) => {
        setTodos(data.todos);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [currentDate]);

  const toggleTodo = (id: number) => {
    setTodos((prevTodos) =>
      prevTodos.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const changeDay = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const formattedDate = currentDate.toLocaleDateString('uk-UA');

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.h1} accessibilityRole="header">ToDo List</Text>
      </View>

      <View style={styles.dateContainer}>
        <TouchableOpacity onPress={() => changeDay(-1)}>
          <Ionicons name="chevron-back" size={28} color="#111827" />
        </TouchableOpacity>

        <Text style={styles.block}>{formattedDate}</Text>

        <TouchableOpacity onPress={() => changeDay(1)}>
          <Ionicons name="chevron-forward" size={28} color="#111827" />
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#170681" />
        ) : (
          <FlatList
            data={todos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.todoCard}
                onPress={() => toggleTodo(item.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={item.completed ? "checkbox" : "square-outline"}
                  size={24}
                  color={item.completed ? "#170681" : "#6B7280"}
                />
                <Text style={[styles.todoText, item.completed && styles.completedText]}>
                  {item.todo}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      <View style={styles.addIcon}> 
        <TouchableOpacity onPress={() => alert('Додати завдання')}>
          <Ionicons name="add-circle" size={56} color="#170681" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: "#FFFFFF",
  },
  header: {
    alignItems: "center",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
    marginBottom: 16,
    gap: 16,
  },
  h1: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },
  block: {
    fontSize: 18,
    backgroundColor: "#E5E7EB",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    fontWeight: "500",
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  todoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    gap: 12,
  },
  todoText: {
    fontSize: 16,
    color: "#111827",
    flex: 1,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  addIcon: {
    alignItems: "center",
    paddingVertical: 16,
  },
});
