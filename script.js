// This replaces the manual "const currentUserRole = 'teacher';"
const currentUserRole = localStorage.getItem('userRole') || 'student';

// --- 2. INITIALIZATION ON PAGE LOAD ---
document.addEventListener('DOMContentLoaded', () => {
    console.log("Dashboard Initialized as:", currentUserRole);
    
    // Handle Role Permissions
    const teacherTools = document.querySelectorAll('.attendance-controls, .faculty-controls, .timetable-controls, #uploadForm, .controls-row');
    
    if (currentUserRole === "student") {
        // Hide all teacher-only input areas
        teacherTools.forEach(tool => tool.style.display = "none");
        
        // Update section headers for students
        document.querySelector('.attendance-section h2').innerHTML = '<i class="fa-solid fa-eye"></i> Class Attendance (View Only)';
        document.querySelector('.faculty-section h2').innerHTML = '<i class="fa-solid fa-users"></i> Our Faculty';
    }

    // Load Default Timetable Rows
    initTimetable();
});

// --- 3. ATTENDANCE LOGIC (With your specific courses) ---
function generateAttendanceList() {
    const course = document.getElementById('attCourse').value;
    const subject = document.getElementById('attSubject').value;

    if (!course || !subject) return alert("Please select Course and Subject!");

    const tbody = document.getElementById('attendanceBody');
    tbody.innerHTML = ''; // Clear list

    // Sample Students
    const students = [
        { roll: "101", name: "Aman Gupta" },
        { roll: "102", name: "Isha Sharma" },
        { roll: "103", name: "Suresh Raina" }
    ];

    students.forEach(s => {
        tbody.innerHTML += `
            <tr>
                <td>${s.roll}</td>
                <td>${s.name}</td>
                <td>
                    <button class="btn-status btn-p" onclick="toggleStatus(this)">P</button>
                    <button class="btn-status btn-a" onclick="toggleStatus(this)">A</button>
                </td>
            </tr>`;
    });
}

function toggleStatus(btn) {
    if (currentUserRole !== "teacher") {
        return alert("Access Denied: Students cannot mark attendance.");
    }
    const parent = btn.parentElement;
    parent.querySelectorAll('.btn-status').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// --- Pre-load Courses so it's not empty ---
function loadDefaultData() {
    const courseGrid = document.getElementById('courseGrid');
    const courses = ['BTECH', 'BCA', 'BCOM', 'BBA', 'BA', 'MBA', 'BSC 1', 'BSC 2'];
    
    if(courseGrid) {
        courseGrid.innerHTML = ''; // Clear existing
        courses.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            card.innerHTML = `<strong>${course}</strong><br><small>Academic Program</small>`;
            courseGrid.appendChild(card);
        });
    }
}

// Run this when the page loads
// Add this inside your DOMContentLoaded event
document.addEventListener('DOMContentLoaded', () => {
    const role = localStorage.getItem('userRole') || 'student';
    
    // Display the logged-in role
    const roleDisplay = document.getElementById('displayRole');
    if(roleDisplay) roleDisplay.innerText = role;

    // ... your existing code ...
});

// The Logout Function
function logout() {
    if(confirm("Are you sure you want to logout?")) {
        // Clear the saved role
        localStorage.removeItem('userRole');
        // Redirect to login page
        window.location.href = "index.html";
    }
}

function addFaculty() {
    const name = document.getElementById('facName').value;
    const dept = document.getElementById('facDept').value;
    if(!name || !dept) return alert("Enter teacher details!");

    const grid = document.getElementById('facultyGrid');
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const card = document.createElement('div');
    card.className = 'faculty-card';
    card.innerHTML = `<div class="fac-avatar">${initials}</div><strong>${name}</strong><p>${dept}</p>`;
    grid.appendChild(card);
}

// --- 5. RESULT PORTAL LOGIC ---
function checkResult() {
    const roll = document.getElementById('resRoll').value;
    const display = document.getElementById('resultDisplay');
    
    if (!roll) {
        alert("Please enter a Roll Number first!");
        return;
    }

    display.style.display = "block"; // Make the black box visible
    display.innerHTML = `
        <div style="padding: 20px; border: 1px dashed #fff; margin-top: 15px;">
            <h3 style="color: #fbbf24;">OFFICIAL RESULT FOUND</h3>
            <p><strong>Student Roll:</strong> ${roll}</p>
            <p><strong>Status:</strong> PASSED</p>
            <p><strong>CGPA:</strong> 8.75</p>
            <button onclick="window.print()" style="margin-top:10px; padding:5px 10px; cursor:pointer;">Print Marksheet</button>
        </div>
    `;
}

// --- 6. TIMETABLE LOGIC (7 Periods + Lunch) ---
function initTimetable() {
    const tbody = document.getElementById('timetableBody');
    if(!tbody) return;
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    tbody.innerHTML = '';
    days.forEach(day => {
        tbody.innerHTML += `<tr>
            <td>${day}</td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td class="lunch-cell">LUNCH</td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
            <td contenteditable="${currentUserRole === 'teacher'}"></td>
        </tr>`;
    });
}

function saveCurrentTimetable() {
    const course = document.getElementById('courseName').value;
    if(!course) return alert("Enter Course Title to save!");
    const container = document.getElementById('savedTimetablesContainer');
    const entry = document.createElement('div');
    entry.className = 'timetable-entry'; 
    entry.innerText = course;
    container.appendChild(entry);
    alert("Timetable Saved for " + course);
}