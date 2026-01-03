import React from 'react';
import {TaskProvider} from './src/services/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <TaskProvider>
      <AppNavigator />
    </TaskProvider>
  );
};

export default App;