const input = document.getElementById('input-todo');
const listtodo = document.getElementById('list');
const deletebutton = document.getElementById('clearall');

function addtodo() {
    if (input.value ===''){
        alert(' چیزی نوشته نشده') 
        saveData()
    }else{
        let li = document.createElement('li');
        li.innerHTML = input.value;
        let x = document.createElement('span');
        x.innerHTML = '\u00d7';
        li.appendChild(x);
        listtodo.appendChild(li);
        saveData()
    }
}

listtodo.addEventListener('click' , (e) => {
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
    }else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
    }
    saveData()
})

deletebutton.addEventListener('click' , () => {
     listtodo.innerHTML = '';
    saveData();
})



function saveData(){
 localStorage.setItem('todos' , listtodo.innerHTML);
}

function revealData(){
listtodo.innerHTML = localStorage.getItem('todos');
}

revealData()