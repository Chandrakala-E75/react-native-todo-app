import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import {useTasks} from '../services/TaskContext';

// Screen for creating and adding a new task

const AddTaskScreen = ({navigation}: any) => {
  // Accesses addTask function from global Task Context
  const {addTask} = useTasks();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState('Medium');

// Validates input and adds a new task to the task list
 
  const handleAddTask = () => {
    if (!title || !description) {
      Alert.alert('Error', 'Please fill Title and Description');
      return;
    }
    
    const currentDateTime = new Date().toLocaleString();
    
    // Saves task details to global state

    addTask({
      title,
      description,
      dateTime: currentDateTime,
      deadline: deadline || 'No deadline',
      priority,
    });
    
    Alert.alert('Success', 'Task added successfully!');
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.emoji}>📝</Text>
        <Text style={styles.title}>Create New Task</Text>
        <Text style={styles.subtitle}>Fill in the details below</Text>
      </View>

      <View style={styles.formSection}>
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>📌 Task Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter task title"
            placeholderTextColor="#999"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>📄 Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter task description"
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>📅 Date-Time: Auto-generated on save</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>⏰ Deadline (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="YYYY-MM-DD HH:MM"
            placeholderTextColor="#999"
            value={deadline}
            onChangeText={setDeadline}
          />
        </View>

        <View style={styles.prioritySection}>
          <Text style={styles.inputLabel}>🎯 Priority Level</Text>
          <View style={styles.priorityContainer}>
            {[
              {label: 'High', color: '#FF3B30', emoji: '🔴'},
              {label: 'Medium', color: '#FF9500', emoji: '🟡'},
              {label: 'Low', color: '#34C759', emoji: '🟢'}
            ].map(p => (
              <TouchableOpacity
                key={p.label}
                style={[
                  styles.priorityBtn,
                  priority === p.label && {backgroundColor: p.color, borderColor: p.color}
                ]}
                onPress={() => setPriority(p.label)}>
                <Text style={styles.priorityEmoji}>{p.emoji}</Text>
                <Text style={[
                  styles.priorityText,
                  priority === p.label && styles.priorityTextActive
                ]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
          <Text style={styles.buttonText}>✓ Add Task</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerSection: {
    backgroundColor: '#FF9500',
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFF3E0',
  },
  formSection: {
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    color: '#000',
    elevation: 1,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  infoBox: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  infoText: {
    fontSize: 14,
    color: '#1976D2',
    fontStyle: 'italic',
  },
  prioritySection: {
    marginBottom: 20,
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityBtn: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#fff',
    alignItems: 'center',
    elevation: 1,
  },
  priorityEmoji: {
    fontSize: 24,
    marginBottom: 5,
  },
  priorityText: {
    textAlign: 'center',
    color: '#333',
    fontWeight: '600',
    fontSize: 14,
  },
  priorityTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#FF9500',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddTaskScreen;