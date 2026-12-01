import React, { useState, useEffect } from "react";
import {
  Text,
  TextInput,
  Button,
  View,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Modal,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useForm, Controller } from "react-hook-form";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";

type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
  priority?: Priority;
  deadline?: string;
};

type TodoResponse = {
  todos: Todo[];
};

type Priority = "high" | "medium" | "low";

type FormValues = {
  todo: string;
  priority: Priority;
  deadline: Date;
};

export default function Index() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [pickerMode, setPickerMode] = useState<"date" | null>(null);

  useEffect(() => {
    let isCurrent = true;

    fetch("https://dummyjson.com/todos")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load todos: ${res.status}`);
        }
        return res.json();
      })
      .then((data: TodoResponse) => {
        if (!isCurrent) return;
        setTodos(data.todos);
        setLoading(false);
      })
      .catch((error) => {
        if (!isCurrent) return;
        console.error("Failed to load todos:", error);
        setLoadError("Не вдалося завантажити завдання. Спробуйте пізніше.");
        setLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const changeDay = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      todo: "",
      priority: "medium",
      deadline: new Date(),
    },
  });

  const handleCloseModal = () => {
    setPickerMode(null);
    setFormVisible(false);
  };

  const onSubmit = (data: FormValues) => {
    const title = data.todo.trim();

    setLoadError(null);
    setTodos((currentTodos) => {
      const id =
        currentTodos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0) + 1;

      return [
        {
          id,
          todo: title,
          completed: false,
          userId: 1,
          priority: data.priority,
          deadline: data.deadline.toISOString(),
        },
        ...currentTodos,
      ];
    });
    reset();
    handleCloseModal();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.h1} accessibilityRole="header">
          ToDo List
        </Text>
      </View>

      <View style={styles.dateContainer}>
        <TouchableOpacity onPress={() => changeDay(-1)}>
          <Ionicons name="chevron-back" size={28} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.block}>
          {currentDate.toLocaleDateString("uk-UA")}
        </Text>
        <TouchableOpacity onPress={() => changeDay(1)}>
          <Ionicons name="chevron-forward" size={28} color="#111827" />
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#170681" />
        ) : loadError ? (
          <Text style={styles.errorText}>{loadError}</Text>
        ) : (
          <FlatList
            data={todos}
            keyExtractor={(item) => item.id.toString()}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Завдань поки немає.</Text>
            }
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
                <View style={styles.todoContent}>
                  <Text
                    style={[
                      styles.todoText,
                      item.completed && styles.completedText,
                    ]}
                  >
                    {item.todo}
                  </Text>
                  <View style={styles.todoMeta}>
                    <Text
                      style={[
                        styles.statusBadge,
                        item.completed ? styles.doneBadge : styles.todoBadge,
                      ]}
                    >
                      {item.completed ? "done" : "to-do"}
                    </Text>
                    {item.priority && (
                      <Text style={styles.metaText}>{item.priority}</Text>
                    )}
                    {item.deadline && (
                      <Text style={styles.metaText}>
                        До {new Date(item.deadline).toLocaleDateString("uk-UA")}
                      </Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      <View style={styles.addIcon}>
        <TouchableOpacity onPress={() => setFormVisible(true)}>
          <Ionicons name="add-circle" size={56} color="#170681" />
        </TouchableOpacity>
      </View>

      <Modal
        visible={formVisible}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Додати завдання</Text>

            <Controller
              control={control}
              rules={{
                validate: (value) =>
                  value.trim().length > 0 || "Введіть назву завдання.",
              }}
              name="todo"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Назва завдання"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.todo && (
              <Text style={styles.errorText}>{errors.todo.message}</Text>
            )}

            <View style={styles.container}>
              <Text style={styles.label}>Пріоритет:</Text>
              <View style={styles.pickerWrapper}>
                <Controller
                  control={control}
                  name="priority"
                  render={({ field: { onChange, value } }) => (
                    <Picker<Priority>
                      selectedValue={value}
                      onValueChange={onChange}
                    >
                      <Picker.Item label="Високий" value="high" />
                      <Picker.Item label="Середній" value="medium" />
                      <Picker.Item label="Низький" value="low" />
                    </Picker>
                  )}
                />
              </View>
            </View>

            <View style={styles.container}>
              <Text style={styles.label}>Виконати до:</Text>
              <Controller
                control={control}
                name="deadline"
                render={({ field: { onChange, value } }) => (
                  <>
                    <View style={styles.deadlineRow}>
                      <TouchableOpacity
                        style={styles.deadlineButton}
                        onPress={() => setPickerMode("date")}
                      >
                        <Ionicons name="calendar-outline" size={18} color="#111827" />
                        <Text style={styles.deadlineText}>
                          {value.toLocaleDateString("uk-UA")}
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {pickerMode !== null && (
                      <DateTimePicker
                        value={value}
                        mode="date"
                        minimumDate={new Date()}
                        onChange={(
                          _event: DateTimePickerEvent,
                          selectedDate?: Date
                        ) => {
                          if (Platform.OS === "android") setPickerMode(null);
                          if (selectedDate) onChange(selectedDate);
                        }}
                      />
                    )}
                  </>
                )}
              />
            </View>

            <Button
              title="Зберегти"
              onPress={() => {
                void handleSubmit(onSubmit)();
              }}
            />
            <Button title="Скасувати" onPress={handleCloseModal} />
          </View>
        </View>
      </Modal>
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
  todoContent: {
    flex: 1,
    gap: 6,
  },
  todoText: {
    fontSize: 16,
    color: "#111827",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  todoMeta: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  statusBadge: {
    overflow: "hidden",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 12,
    fontWeight: "600",
  },
  todoBadge: {
    backgroundColor: "#FEF3C7",
    color: "#92400E",
  },
  doneBadge: {
    backgroundColor: "#DCFCE7",
    color: "#166534",
  },
  metaText: {
    fontSize: 12,
    color: "#6B7280",
  },
  addIcon: {
    alignItems: "center",
    paddingVertical: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  modalContent: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    gap: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
  },
  errorText: {
    color: "#DC2626",
    fontSize: 13,
  },
  emptyText: {
    textAlign: "center",
    color: "#6B7280",
  },
  container: {
    gap: 6,
  },
  label: {
    fontSize: 16,
    color: "#111827",
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    overflow: "hidden",
  },
  deadlineRow: {
    flexDirection: "row",
    gap: 10,
  },
  deadlineButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
  },
  deadlineText: {
    fontSize: 15,
    color: "#111827",
  },
});
