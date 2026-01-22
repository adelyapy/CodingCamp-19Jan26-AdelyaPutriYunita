// Ambil elemen DOM
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const timeInput = document.getElementById('time-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const deleteAllBtn = document.getElementById('delete-all-btn');
const filterBtn = document.getElementById('filter-btn');

// Array untuk menyimpan data (sebagai database sementara)
let todos = [];
let currentFilter = 'all'; // all, pending, completed

// Fungsi untuk format tanggal menjadi dd/mm/yyyy
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Fungsi untuk format waktu menjadi HH:mm
function formatTime(timeString) {
    if (!timeString) return '-';
    // timeString format: "HH:mm"
    return timeString;
}

// Fungsi untuk merender/menampilkan data ke tabel
function renderTodos(data = todos) {
    todoList.innerHTML = '';

    // Filter berdasarkan status jika diperlukan
    let filteredData = data;
    if (currentFilter === 'pending') {
        filteredData = data.filter(item => item.status === 'Pending');
    } else if (currentFilter === 'completed') {
        filteredData = data.filter(item => item.status === 'Completed');
    }

    if (filteredData.length === 0) {
        todoList.innerHTML = `<tr><td colspan="5" id="no-task-message">No task found</td></tr>`;
        return;
    }

    filteredData.forEach((item, index) => {
        // Cari index asli di array todos
        const originalIndex = todos.findIndex(t => t === item);
        const row = document.createElement('tr');
        row.className = item.status === 'Completed' ? 'completed-task' : '';
        
        const statusColor = item.status === 'Completed' ? '#4ade80' : '#ff9f43';
        const statusText = item.status === 'Completed' ? 'Completed' : 'Pending';
        
        row.innerHTML = `
            <td class="task-text ${item.status === 'Completed' ? 'strikethrough' : ''}">${item.task}</td>
            <td>${formatDate(item.date)}</td>
            <td>${formatTime(item.time)}</td>
            <td>
                <span class="status-badge" style="color: ${statusColor}; cursor: pointer;" onclick="toggleStatus(${originalIndex})">
                    ${statusText}
                </span>
            </td>
            <td>
                <button class="delete-btn" onclick="deleteTodo(${originalIndex})">Delete</button>
            </td>
        `;
        todoList.appendChild(row);
    });
}

// Fungsi Tambah Todo
addBtn.addEventListener('click', () => {
    const taskValue = todoInput.value.trim();
    const dateValue = dateInput.value;
    const timeValue = timeInput.value;

    // 1. Validasi Input (Instruksi Poin 2)
    if (taskValue === "" || dateValue === "") {
        alert("Oops! Isi tugas dan tanggal terlebih dahulu.");
        return;
    }

    // Validasi tanggal tidak boleh di masa lalu
    const selectedDate = new Date(dateValue);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert("Tanggal tidak boleh di masa lalu!");
        return;
    }

    // Validasi jika tanggal hari ini, waktu tidak boleh di masa lalu
    if (selectedDate.getTime() === today.getTime() && timeValue) {
        const now = new Date();
        const [hours, minutes] = timeValue.split(':');
        const selectedTime = new Date();
        selectedTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        if (selectedTime < now) {
            alert("Waktu tidak boleh di masa lalu untuk hari ini!");
            return;
        }
    }

    // 2. Masukkan ke array
    const newTodo = {
        task: taskValue,
        date: dateValue,
        time: timeValue || '',
        status: 'Pending'
    };

    todos.push(newTodo);

    // 3. Reset input dan tampilkan ulang
    todoInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
    renderTodos();
});

// Fungsi Hapus Satu (berdasarkan index)
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Fungsi Hapus Semua (Delete All)
deleteAllBtn.addEventListener('click', () => {
    if (todos.length > 0) {
        if (confirm("Hapus semua tugas?")) {
            todos = [];
            renderTodos();
        }
    }
});

// Fungsi Toggle Status (Pending <-> Completed)
function toggleStatus(index) {
    if (todos[index].status === 'Pending') {
        todos[index].status = 'Completed';
    } else {
        todos[index].status = 'Pending';
    }
    renderTodos();
}

// Fungsi Filter dengan dropdown menu
filterBtn.addEventListener('click', () => {
    // Toggle filter options
    const filterOptions = ['all', 'pending', 'completed'];
    const currentIndex = filterOptions.indexOf(currentFilter);
    currentFilter = filterOptions[(currentIndex + 1) % filterOptions.length];
    
    // Update button text
    const filterText = {
        'all': 'FILTER: ALL',
        'pending': 'FILTER: PENDING',
        'completed': 'FILTER: COMPLETED'
    };
    filterBtn.textContent = filterText[currentFilter];
    
    renderTodos();
});

// Jalankan render pertama kali saat halaman dimuat
renderTodos();