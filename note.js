// start function show Modal
const addNoteBtn = document.querySelector(".addnote")
const modal = document.querySelector(".fullscreen")
function showModal() {
    modal.classList.add("show");
}
addNoteBtn.addEventListener("click", showModal)
//end function show Modal
// start cancel btn
const cancelBtn = document.querySelector(".cancel")
function cancelNote() {
    modal.classList.remove("show");
}
cancelBtn.addEventListener("click", cancelNote)
// end cancel btn
// start function createNote
let noteArray = [];
const createNoteBtn = document.querySelector(".create-note")
let titleInput = document.getElementById("title")
let contentInput = document.getElementById("con")
let tagsInput = document.getElementById("tags")
let notes = document.querySelector(".notes");
let noteLength = document.querySelector(".length")
let date = new Date();
let noteDate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
function addNote(notesArray) {
    notes.innerHTML = "";
    let identify = 0;
    notesArray.forEach((note) => {
        notes.innerHTML += `
            <div class="note" id=${identify}>
                <div class="head">
                    <h3>${note.title}</h3>
                    <div class="icons">
                        <i class="fa-solid fa-pen edit"></i>
                        <i class="fa-regular fa-trash-can delete"></i>
                    </div>
                </div>
                <div class="body">
                    <p>${note.info}</p>
                </div>
                <div class="foot">
                    <span>${note.tag}</span>
                    <p class="date">${note.date}</p>
                </div>
            </div>
        `
        identify++;
    })
}
function reset() {
    titleInput.value = "";
    contentInput.value = "";
    tagsInput.value = "";
}

function createNote(e) {
    if (titleInput.value != "" && contentInput.value != "" && tagsInput.value != "") {
        let objNote = {
            title: titleInput.value,
            info: contentInput.value,
            tag: tagsInput.value,
            date: noteDate,
        }
        noteArray.push(objNote);
        addNote(noteArray);
        reset();
        cancelNote();
        noteLength.innerHTML = `${noteArray.length} note`
        localSaving(noteArray);
    }
    else {
        e.preventDefault();
    }
}
createNoteBtn.addEventListener("click", createNote);
// end function createNote
// start deletenote
function deleteNote(e) {
    if (e.target.classList.contains("delete")) {
        let noteId = +(e.target.parentElement.parentElement.parentElement.getAttribute("id"));
        noteArray.splice(noteId, 1);
        addNote(noteArray);
        noteLength.innerHTML = `${noteArray.length} note`
        localSaving(noteArray);
    }
}
notes.addEventListener("click", deleteNote);
// end deletenote

// start update note
let editmodal = document.querySelector(".fullscreen2");
let titleInputedit = document.getElementById("title2");
let contentInputedit = document.getElementById("con2");
let tagInputedit = document.getElementById("tags2");
let canceleditBtn = document.querySelector(".cancel2")
let saveChangeBtn = document.querySelector(".save-change")
let currentId = null;
function showModal2() {
    editmodal.classList.add("show");
}
function saveValues(id) {
    currentId = id;
    noteArray.forEach((note, i) => {
        if (id == i) {
            titleInputedit.value = note.title;
            contentInputedit.value = note.info;
            tagInputedit.value = note.tag;
        }
    })
}
function editModal(e) {
    if (e.target.classList.contains("edit")) {
        showModal2();
        let noteId = +(e.target.parentElement.parentElement.parentElement.getAttribute("id"));
        saveValues(noteId);
    }
}
notes.addEventListener("click", editModal)
function closeModal(e) {
    editmodal.classList.remove("show");
}
canceleditBtn.addEventListener("click", closeModal)

function saveChanges(id) {
    if (titleInputedit.value != "" && contentInputedit.value != "" && tagInputedit.value != "") {
        noteArray.forEach((note, i) => {
            if (id == i) {
                note.title = titleInputedit.value;
                note.info = contentInputedit.value;
                note.tag = tagInputedit.value;
            }
        })
        addNote(noteArray);
        closeModal();
        localSaving(noteArray);
    }
}
saveChangeBtn.addEventListener("click", function () {
    saveChanges(currentId);
})
// end update note
// start saving to local storage
function localSaving(notesArray) {
    localStorage.setItem("notes", JSON.stringify(notesArray));
}

function loadedsavingData() {
    if (localStorage.getItem("notes")) {
        noteArray = JSON.parse(localStorage.getItem("notes"))
    }
    addNote(noteArray);
    noteLength.innerHTML = `${noteArray.length} note`
}
window.addEventListener("load", loadedsavingData);
// end saving to local storage
// start search 
let searchInput = document.getElementById("search");
function filtering(e) {
    if (searchInput.value != "") {
        xArray = noteArray.filter((note) => {
            if (note.title.includes(searchInput.value)) {
                return note;
            }
        })
        addNote(xArray);
    }
    else {
        addNote(noteArray);
    }

}
searchInput.addEventListener("keydown", filtering);
// end search 
