// Load notes when page opens
document.addEventListener('DOMContentLoaded', loadNotes);

// Function to save a new note
function saveNote() {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    const date = document.getElementById('noteDate').value;
    
    // Validation: Check if title and content are filled
    if (title === "" || content === "") {
        alert("Please fill in both title and details!");
        return;
    }
    
    // Get existing notes from localStorage or create empty array
    let notes = JSON.parse(localStorage.getItem('myMemories')) || [];
    
    // Create new note object
    const newNote = {
        id: Date.now(), // Unique ID using timestamp
        title: title,
        content: content,
        date: date,
        createdAt: new Date().toLocaleString()
    };
    
    // Add new note to array and save to localStorage
    notes.push(newNote);
    localStorage.setItem('myMemories', JSON.stringify(notes));
    
    // Clear input fields
    document.getElementById('noteTitle').value = "";
    document.getElementById('noteContent').value = "";
    document.getElementById('noteDate').value = "";
    
    // Refresh the notes list
    loadNotes();
}

// Function to load and display all notes
function loadNotes() {
    const notesList = document.getElementById('notesList');
    let notes = JSON.parse(localStorage.getItem('myMemories')) || [];
    
    // If no notes exist
    if (notes.length === 0) {
        notesList.innerHTML = "<p style='text-align:center; color:#999;'>No memories yet. Start adding!</p>";
        return;
    }
    
    // Display notes in reverse order - latest first
    notesList.innerHTML = notes.reverse().map(note => `
        <div class="note-card">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <small>📅 ${note.date || 'No date set'} | Added: ${note.createdAt}</small>
            <button onclick="deleteNote(${note.id})">Delete</button>
        </div>
    `).join('');
}

// Function to search notes
function searchNotes() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    let notes = JSON.parse(localStorage.getItem('myMemories')) || [];
    
    // Filter notes based on search term
    const filtered = notes.filter(note => 
        note.title.toLowerCase().includes(searchTerm) || 
        note.content.toLowerCase().includes(searchTerm)
    );
    
    const notesList = document.getElementById('notesList');
    
    if (filtered.length === 0) {
        notesList.innerHTML = "<p style='text-align:center; color:#999;'>No matching memories found.</p>";
        return;
    }
    
    // Display filtered results
    notesList.innerHTML = filtered.reverse().map(note => `
        <div class="note-card">
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <small>📅 ${note.date || 'No date set'} | Added: ${note.createdAt}</small>
            <button onclick="deleteNote(${note.id})">Delete</button>
        </div>
    `).join('');
}

// Function to delete a note
function deleteNote(id) {
    // Confirm before deleting
    if (confirm("Are you sure you want to delete this memory?")) {
        let notes = JSON.parse(localStorage.getItem('myMemories')) || [];
        // Remove note with matching ID
        notes = notes.filter(note => note.id !== id);
        localStorage.setItem('myMemories', JSON.stringify(notes));
        loadNotes(); // Refresh list
    }
}
