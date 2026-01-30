# Responsive To-Do List Application

A modern, responsive to-do list web application built with HTML, CSS, and JavaScript, featuring Firebase integration for persistent data storage and user-based access control.

## Features

- ✅ **User Authentication**: Simple username-based authentication
- ✅ **CRUD Operations**: Create, Read, Update, and Delete to-do items
- ✅ **Access Control**: Only the creator can edit or delete their own items
- ✅ **Real-time Updates**: Changes sync across all users instantly without page reloads
- ✅ **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- ✅ **Clean UI**: Modern, intuitive interface with smooth animations

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Responsive design with Flexbox and CSS Grid
- **JavaScript (ES6+)**: Async/await for asynchronous operations
- **Firebase**: 
  - Firestore Database for data persistence
  - Firebase Authentication for user management

## Setup Instructions

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Enable **Firestore Database**:
   - Go to "Firestore Database" in the left sidebar
   - Click "Create database"
   - Start in **test mode** (for development)
   - Choose a location for your database

4. Enable **Authentication**:
   - Go to "Authentication" in the left sidebar
   - Click "Get started"
   - Enable "Anonymous" authentication method

### 2. Get Firebase Configuration

1. In Firebase Console, go to Project Settings (gear icon)
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register your app (you can use any app nickname)
5. Copy the Firebase configuration object

### 3. Configure the Application

1. Open `app.js` in your code editor
2. Replace the `firebaseConfig` object (lines 3-9) with your Firebase configuration:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 4. Set Up Firestore Security Rules

1. In Firebase Console, go to "Firestore Database" → "Rules"
2. Replace the default rules with the following:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read/write their own document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Todos collection
    match /todos/{todoId} {
      // Anyone authenticated can read todos
      allow read: if request.auth != null;
      
      // Only the creator can create, update, or delete their todos
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

3. Click "Publish" to save the rules

### 5. Run the Application

You can run this application in several ways:

**Option 1: Using a Local Server (Recommended)**
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

**Option 2: Using VS Code Live Server**
- Install the "Live Server" extension in VS Code
- Right-click on `index.html` and select "Open with Live Server"

**Option 3: Direct File Access**
- Simply open `index.html` in your browser (note: some features may not work due to CORS restrictions)

## Usage

1. **Sign In**: Enter a username and click "Sign In"
2. **Add Tasks**: Type a task in the input field and click "Add Task" or press Enter
3. **Complete Tasks**: Check the checkbox next to a task to mark it as complete
4. **Edit Tasks**: Click "Edit" on your own tasks to modify them
5. **Delete Tasks**: Click "Delete" on your own tasks to remove them
6. **View Others' Tasks**: You can see all tasks but can only modify your own

## Project Structure

```
taste/
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── app.js          # Application logic and Firebase integration
└── README.md       # This file
```

## Security Features

- **Access Control**: Only task creators can edit or delete their tasks
- **Firestore Rules**: Server-side security rules enforce permissions
- **Input Validation**: Client-side validation prevents empty tasks
- **XSS Protection**: User input is escaped to prevent cross-site scripting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Portfolio Highlights

This project demonstrates:

- ✅ **CRUD Operations**: Full Create, Read, Update, Delete functionality
- ✅ **Access Control**: User-based permissions and security
- ✅ **Responsive Design**: Mobile-first approach with breakpoints
- ✅ **Asynchronous Programming**: Async/await patterns
- ✅ **Real-time Data**: Live updates using Firestore listeners
- ✅ **Modern JavaScript**: ES6+ features and best practices
- ✅ **UI/UX Design**: Clean, intuitive interface with animations

## Troubleshooting

**Firebase connection errors:**
- Verify your Firebase configuration in `app.js`
- Check that Firestore Database is enabled
- Ensure Anonymous authentication is enabled

**Tasks not saving:**
- Check browser console for errors
- Verify Firestore security rules are published
- Ensure you're signed in

**Real-time updates not working:**
- Check your internet connection
- Verify Firestore rules allow read access
- Check browser console for permission errors

## License

This project is open source and available for use in portfolios and learning purposes.
