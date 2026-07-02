let notes=[];

function addNote(){

    let input=document.getElementById("noteInput");

    if(input.value===""){
        return;
    }

    notes.push(input.value);

    displayNotes();

    input.value="";
}

function displayNotes(){

    let notesDiv=document.getElementById("notes");

    notesDiv.innerHTML="";

    notes.forEach((note,index)=>{

        notesDiv.innerHTML += `
        <div class="note">
            ${note}
            <button onclick="deleteNote(${index})">
            Delete
            </button>
        </div>`;
    });
}

function deleteNote(index){
    notes.splice(index,1);
    displayNotes();
}