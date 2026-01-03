import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {useTasks} from '../services/TaskContext';
import auth from '@react-native-firebase/auth';

// Home screen to display and manage user tasks

const HomeScreen = ({navigation}: any) => {

  // Accesses global task state and actions from Context API

  const {tasks, deleteTask, toggleTask} = useTasks();
  const [filter, setFilter] = useState('All'); 
  const [sortBy, setSortBy] = useState('Priority'); 

  const handleLogout = async () => {
  try {
    await auth().signOut();
    // Navigation will happen automatically via auth state listener
  } catch (error: any) {
    Alert.alert('Logout Error', error.message);
  }
};

  // Filters and sorts tasks based on user selection

  const getFilteredTasks = () => {
    let filtered = tasks;
    
    if (filter === 'Completed') {
      filtered = tasks.filter(task => task.completed);
    } else if (filter === 'Pending') {
      filtered = tasks.filter(task => !task.completed);
    }
    
    if (sortBy === 'Priority') {
      const priorityOrder = {High: 1, Medium: 2, Low: 3};
      filtered = [...filtered].sort((a, b) => 
        priorityOrder[a.priority as keyof typeof priorityOrder] - 
        priorityOrder[b.priority as keyof typeof priorityOrder]
      );
    }
    
    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        {['All', 'Pending', 'Completed'].map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}>
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Sort Button */}
      <TouchableOpacity 
        style={styles.sortBtn}
        onPress={() => setSortBy(sortBy === 'Priority' ? 'Date' : 'Priority')}>
        <Text style={styles.sortText}>
          📊 Sort: {sortBy}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.taskItem}>
            <TouchableOpacity 
              style={styles.checkbox}
              onPress={() => toggleTask(item.id)}>
              <Text style={styles.checkboxText}>
                {item.completed ? '✓' : '○'}
              </Text>
            </TouchableOpacity>
            
            <View style={styles.taskContent}>
              <Text style={[styles.taskTitle, item.completed && styles.completed]}>
                {item.title}
              </Text>
              <Text style={styles.taskDescription}>{item.description}</Text>
              <Text style={styles.taskDateTime}>📅 {item.dateTime}</Text>
              <Text style={styles.taskDeadline}>⏰ Deadline: {item.deadline || 'No deadline'}</Text>
              <Text style={[
                styles.taskPriority,
                item.priority === 'High' && styles.priorityHigh,
                item.priority === 'Medium' && styles.priorityMedium,
                item.priority === 'Low' && styles.priorityLow,
              ]}>
                Priority: {item.priority}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteBtnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {filter === 'All' ? 'No tasks yet. Add one!' : `No ${filter.toLowerCase()} tasks.`}
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddTask')}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f5f5f5'},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#fff',
    elevation: 2,
  },
  title: {fontSize: 24, fontWeight: 'bold', color: '#000'},
  logoutText: {color: '#007AFF', fontSize: 16},
  filterContainer: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
    backgroundColor: '#fff',
  },
  filterBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterText: {
    textAlign: 'center',
    color: '#333',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#fff',
  },
  sortBtn: {
    backgroundColor: '#fff',
    padding: 12,
    marginHorizontal: 15,
    marginTop: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sortText: {
    textAlign: 'center',
    color: '#333',
    fontWeight: '600',
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 5,
    borderRadius: 8,
    flexDirection: 'row',
    elevation: 1,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxText: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  taskDateTime: {
    fontSize: 12,
    color: '#999',
    marginBottom: 3,
  },
  taskDeadline: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  taskPriority: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  priorityHigh: {color: '#FF3B30'},
  priorityMedium: {color: '#FF9500'},
  priorityLow: {color: '#34C759'},
  deleteBtn: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  deleteBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    margin: 15,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;