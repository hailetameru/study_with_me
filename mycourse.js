// =============================================
// NOTES MODAL
// =============================================
function openNotesModal() {
    document.getElementById('notesModal').classList.add('active');
    loadNotes();
}

function closeNotesModal() {
    document.getElementById('notesModal').classList.remove('active');
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
}

function saveNote() {
    const title   = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();

    if (!title || !content) {
        alert("Please enter both title and note content.");
        return;
    }

    const formData = new FormData();
    formData.append('action', 'add_note');
    formData.append('title', title);
    formData.append('content', content);

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("✅ Note saved!");
            closeNotesModal();
            loadNotes();
        } else {
            alert("Error: " + data.error);
        }
    });
}

function loadNotes() {
    const formData = new FormData();
    formData.append('action', 'get_notes');

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        const card     = document.getElementById('notesListCard');
        const notesList = document.getElementById('notesList');
        notesList.innerHTML = '';

        if (data.success && data.notes.length > 0) {
            card.style.display = 'block';
            data.notes.forEach(note => {
                notesList.innerHTML += `
                    <div class="note-item">
                        <div>
                            <div class="note-item-title">${note.title}</div>
                            <div class="note-item-content">${note.content}</div>
                        </div>
                        <button class="note-delete-btn" onclick="deleteNote(${note.id})">🗑️</button>
                    </div>`;
            });
        } else {
            card.style.display = 'none';
        }
    });
}

function deleteNote(id) {
    if (!confirm("Delete this note?")) return;

    const formData = new FormData();
    formData.append('action', 'delete_note');
    formData.append('id', id);

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) loadNotes();
    });
}

// =============================================
// PDF MODAL
// =============================================
function openPdfModal() {
    document.getElementById('pdfModal').classList.add('active');
    loadPdfs();
}

function closePdfModal() {
    document.getElementById('pdfModal').classList.remove('active');
    document.getElementById('selectedFileName').textContent = 'No file selected';
    document.getElementById('pdfFileInput').value = '';
}

function showFileName(input) {
    const name = input.files[0] ? input.files[0].name : 'No file selected';
    document.getElementById('selectedFileName').textContent = name;
}

function uploadPdf() {
    const fileInput = document.getElementById('pdfFileInput');
    if (!fileInput.files[0]) {
        alert("Please select a PDF file first.");
        return;
    }

    const formData = new FormData();
    formData.append('action', 'upload_pdf');
    formData.append('pdf_file', fileInput.files[0]);

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("✅ PDF uploaded: " + data.original);
            closePdfModal();
            loadPdfs();
        } else {
            alert("Error: " + data.error);
        }
    });
}

function loadPdfs() {
    const formData = new FormData();
    formData.append('action', 'get_pdfs');

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        const card    = document.getElementById('pdfListCard');
        const pdfList = document.getElementById('pdfList');
        pdfList.innerHTML = '';

        if (data.success && data.pdfs.length > 0) {
            card.style.display = 'block';
            data.pdfs.forEach(pdf => {
                pdfList.innerHTML += `
                    <div class="pdf-item">
                        <div class="pdf-item-name">📄 ${pdf.original_name}</div>
                        <div class="pdf-item-actions">
                            <button class="pdf-open-btn" 
                                onclick="window.open('../uploads/${pdf.filename}')">Open</button>
                            <button class="pdf-delete-btn" 
                                onclick="deletePdf(${pdf.id})">🗑️</button>
                        </div>
                    </div>`;
            });
        } else {
            card.style.display = 'none';
        }
    });
}

function deletePdf(id) {
    if (!confirm("Delete this PDF?")) return;

    const formData = new FormData();
    formData.append('action', 'delete_pdf');
    formData.append('id', id);

    fetch('../PHP/notes.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        if (data.success) loadPdfs();
    });
}

// =============================================
// COURSES
// =============================================
function loadCourses() {
    const formData = new FormData();
    formData.append('action', 'get');

    fetch('../PHP/courses.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        const tbody = document.getElementById('courseTableBody');
        tbody.innerHTML = '';

        if (data.success && data.courses.length > 0) {
            data.courses.forEach((course, index) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${index + 1}.${course.code}</td>
                        <td>${course.name}</td>
                        <td>
                            <button onclick="deleteCourse(${course.id})"
                                style="background:none;border:none;color:red;cursor:pointer;">✕</button>
                        </td>
                    </tr>`;
            });
        } else {
            tbody.innerHTML = '<tr><td colspan="3">No courses yet.</td></tr>';
        }
    });
}

function addSubject() {
    let code = prompt("Enter Subject Code (e.g., CHEM101):");
    let name = prompt("Enter Subject Name (e.g., CHEMISTRY):");

    if (code && name) {
        const formData = new FormData();
        formData.append('action', 'add');
        formData.append('code', code);
        formData.append('name', name);

        fetch('../PHP/courses.php', { method: 'POST', body: formData })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("✅ Subject added!");
                loadCourses();
            } else {
                alert("Error: " + data.error);
            }
        });
    }
}

function deleteCourse(id) {
    if (!confirm("Delete this course?")) return;

    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', id);

    fetch('../PHP/courses.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => { if (data.success) loadCourses(); });
}

// =============================================
// EXAMS
// =============================================
function loadExams() {
    const formData = new FormData();
    formData.append('action', 'get_exams');

    fetch('../PHP/courses.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
        const examList = document.getElementById('examList');
        examList.innerHTML = '';

        if (data.success && data.exams.length > 0) {
            data.exams.forEach((exam, index) => {
                examList.innerHTML += `
                    <div class="exam-item">
                        <input type="radio" name="exam" id="ex${exam.id}">
                        <label for="ex${exam.id}">${exam.title} — ${exam.exam_date}</label>
                    </div>`;
            });
        } else {
            examList.innerHTML = '<p style="color:#aaa;font-size:13px;">No exams added yet.</p>';
        }
    });
}

function addExam() {
    let title = prompt("Enter Exam title (e.g., MID EXAM):");
    let date  = prompt("Enter date (format: 2026-08-10):");

    if (title) {
        const formData = new FormData();
        formData.append('action', 'add_exam');
        formData.append('title', title);
        formData.append('date', date);

        fetch('../PHP/courses.php', { method: 'POST', body: formData })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("✅ Exam added!");
                loadExams();
            }
        });
    }
}

// =============================================
// ON PAGE LOAD
// =============================================
window.addEventListener('DOMContentLoaded', function () {
    loadCourses();
    loadExams();
    loadNotes();
    loadPdfs();
});
