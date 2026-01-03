# React Native Todo App with Firebase Authentication

A feature-rich mobile task management application built with React Native CLI and Firebase Authentication.

## 📱 Features

### Core Functionality
- ✅ User Registration with email and password
- ✅ User Login with Firebase Authentication
- ✅ Secure logout functionality
- ✅ Add tasks with title, description, date-time, deadline, and priority
- ✅ Mark tasks as completed/incomplete
- ✅ Delete tasks
- ✅ View all tasks with their status

### Bonus Features
- ✅ **Sorting & Filtering**: Filter tasks by All/Pending/Completed
- ✅ **Priority-based Sorting**: Tasks sorted by High/Medium/Low priority
- ✅ **Auto Date-Time**: Automatically captures creation time
- ✅ **Modern UI Design**: Beautiful, professional interface with color-coded priorities
- ✅ **Responsive Layout**: Optimized for various screen sizes

## 🛠️ Technical Stack

- **Framework**: React Native CLI
- **Language**: TypeScript
- **Authentication**: Firebase Authentication
- **State Management**: React Context API
- **Navigation**: React Navigation v6
- **UI Components**: React Native core components

## 📂 Project Structure
```
TodoApp/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── AddTaskScreen.tsx
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   └── services/
│       └── TaskContext.tsx
├── android/
├── ios/
└── App.tsx
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- React Native CLI
- Android Studio (for Android)
- JDK 11 or higher

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/Chandrakala-E75/react-native-todo-app.git
cd react-native-todo-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Firebase**
- Create a Firebase project at https://console.firebase.google.com
- Enable Email/Password authentication
- Download `google-services.json` and place it in `android/app/`

4. **Run the app**
```bash
# Start Metro bundler
npm start

# Run on Android
npm run android
```



