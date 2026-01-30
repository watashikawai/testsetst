// Firebase Configuration
// Replace these with your Firebase project credentials
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// DOM Elements
const loginForm = document.getElementById('loginForm');
const userInfo = document.getElementById('userInfo');
const usernameInput = document.getElementById('usernameInput');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const currentUserSpan = document.getElementById('currentUser');
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const editModal = document.getElementById('editModal');
const editTodoInput = document.getElementById('editTodoInput');
const saveEditBtn = document.getElementById('saveEditBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const closeModal = document.getElementById('closeModal');

// State
let currentUser = null;
let editingTodoId = null;

// Authentication Functions
async function signIn(username) {
    if (!username || username.trim() === '') {
        alert('Please enter a username');
        return;
    }

    try {
        loginBtn.disabled = true;
        loginBtn.textContent = 'Signing in...';

        // Use Firebase Anonymous Auth for simplicity
        // In production, you might want to use email/password or other providers
        const userCredential = await auth.signInAnonymously();
        const user = userCredential.user;

        // Store username in Firestore user document
        await db.collection('users').doc(user.uid).set({
            username: username.trim(),
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        currentUser = {
            uid: user.uid,
            username: username.trim()
        };

        updateUI();
    } catch (error) {
        console.error('Sign in error:', error);
        alert('Failed to sign in. Please try again.');
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Sign In';
    }
}

async function signOut() {
    try {
        await auth.signOut();
        currentUser = null;
        editingTodoId = null;
        updateUI();
        todoList.innerHTML = '<div class="empty-state"><p>Sign in to start managing your to-do items!</p></div>';
    } catch (error) {
        console.error('Sign out error:', error);
        alert('Failed to sign out. Please try again.');
    }
}

// Load user data from Firestore
async function loadUserData(uid) {
    try {
        const userDoc = await db.collection('users').doc(uid).get();
        if (userDoc.exists) {
            return userDoc.data().username;
        }
        return 'User';
    } catch (error) {
        console.error('Error loading user data:', error);
        return 'User';
    }
}

// Auth State Listener
auth.onAuthStateChanged(async (user) => {
    if (user) {
        const username = await loadUserData(user.uid);
        currentUser = {
            uid: user.uid,
            username: username
        };
        updateUI();
        loadTodos();
    } else {
        currentUser = null;
        updateUI();
    }
});

// CRUD Operations
async function addTodo() {
    const text = todoInput.value.trim();
    if (!text) {
        alert('Please enter a task');
        return;
    }

    if (!currentUser) {
        alert('Please sign in first');
        return;
    }

    try {
        addTodoBtn.disabled = true;
        addTodoBtn.textContent = 'Adding...';

        await db.collection('todos').add({
            text: text,
            completed: false,
            userId: currentUser.uid,
            username: currentUser.username,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        todoInput.value = '';
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Failed to add task. Please try again.');
    } finally {
        addTodoBtn.disabled = false;
        addTodoBtn.textContent = 'Add Task';
    }
}

async function toggleTodo(todoId, currentStatus) {
    if (!currentUser) return;

    try {
        await db.collection('todos').doc(todoId).update({
            completed: !currentStatus,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    } catch (error) {
        console.error('Error toggling todo:', error);
        alert('Failed to update task. Please try again.');
    }
}

async function deleteTodo(todoId) {
    if (!currentUser) return;

    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        await db.collection('todos').doc(todoId).delete();
    } catch (error) {
        console.error('Error deleting todo:', error);
        alert('Failed to delete task. Please try again.');
    }
}

function openEditModal(todoId, currentText) {
    editingTodoId = todoId;
    editTodoInput.value = currentText;
    editModal.classList.remove('hidden');
    editTodoInput.focus();
}

function closeEditModal() {
    editModal.classList.add('hidden');
    editingTodoId = null;
    editTodoInput.value = '';
}

async function saveEdit() {
    const text = editTodoInput.value.trim();
    if (!text) {
        alert('Please enter a task');
        return;
    }

    if (!editingTodoId || !currentUser) return;

    try {
        saveEditBtn.disabled = true;
        saveEditBtn.textContent = 'Saving...';

        await db.collection('todos').doc(editingTodoId).update({
            text: text,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        closeEditModal();
    } catch (error) {
        console.error('Error updating todo:', error);
        alert('Failed to update task. Please try again.');
    } finally {
        saveEditBtn.disabled = false;
        saveEditBtn.textContent = 'Save';
    }
}

// Load and Display Todos
function loadTodos() {
    if (!currentUser) {
        todoList.innerHTML = '<div class="empty-state"><p>Sign in to start managing your to-do items!</p></div>';
        return;
    }

    todoList.innerHTML = '<div class="loading">Loading tasks...</div>';

    // Real-time listener for todos
    db.collection('todos')
        .orderBy('createdAt', 'desc')
        .onSnapshot((snapshot) => {
            if (snapshot.empty) {
                todoList.innerHTML = '<div class="empty-state"><p>No tasks yet. Add one above!</p></div>';
                return;
            }

            todoList.innerHTML = '';
            snapshot.forEach((doc) => {
                const todo = doc.data();
                const todoId = doc.id;
                const isOwner = currentUser && todo.userId === currentUser.uid;
                
                displayTodo(todoId, todo, isOwner);
            });
        }, (error) => {
            console.error('Error loading todos:', error);
            todoList.innerHTML = '<div class="empty-state"><p>Error loading tasks. Please refresh the page.</p></div>';
        });
}

function displayTodo(todoId, todo, isOwner) {
    const todoItem = document.createElement('div');
    todoItem.className = 'todo-item';
    todoItem.dataset.todoId = todoId;

    const createdAt = todo.createdAt ? todo.createdAt.toDate().toLocaleDateString() : 'Unknown date';

    todoItem.innerHTML = `
        <div class="todo-content">
            <input 
                type="checkbox" 
                class="checkbox" 
                ${todo.completed ? 'checked' : ''}
                ${isOwner ? '' : 'disabled'}
                title="${isOwner ? 'Mark as complete' : 'Only the creator can modify this task'}"
            >
            <div>
                <div class="todo-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</div>
                <div class="todo-meta">Created on ${createdAt}</div>
            </div>
        </div>
        <div class="todo-actions">
            ${isOwner ? `
                <button class="btn btn-secondary" onclick="openEditModal('${todoId}', ${JSON.stringify(todo.text)})" title="Edit task">
                    Edit
                </button>
                <button class="btn btn-danger" onclick="deleteTodo('${todoId}')" title="Delete task">
                    Delete
                </button>
            ` : `
                <span style="color: var(--text-secondary); font-size: 12px;">View only</span>
            `}
        </div>
    `;

    // Add event listener for checkbox
    const checkbox = todoItem.querySelector('.checkbox');
    if (isOwner) {
        checkbox.addEventListener('change', () => {
            toggleTodo(todoId, todo.completed);
        });
    }

    todoList.appendChild(todoItem);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Update UI based on auth state
function updateUI() {
    if (currentUser) {
        loginForm.classList.add('hidden');
        userInfo.classList.remove('hidden');
        todoForm.classList.remove('hidden');
        currentUserSpan.textContent = 'Signed in';
    } else {
        loginForm.classList.remove('hidden');
        userInfo.classList.add('hidden');
        todoForm.classList.add('hidden');
        usernameInput.value = '';
    }
}

// Event Listeners
loginBtn.addEventListener('click', () => {
    signIn(usernameInput.value);
});

usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        signIn(usernameInput.value);
    }
});

logoutBtn.addEventListener('click', signOut);

addTodoBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

saveEditBtn.addEventListener('click', saveEdit);

cancelEditBtn.addEventListener('click', closeEditModal);

closeModal.addEventListener('click', closeEditModal);

editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

editTodoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveEdit();
    }
});

// Make functions globally available for inline event handlers
window.openEditModal = openEditModal;
window.deleteTodo = deleteTodo;
