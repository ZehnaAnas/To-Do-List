const todoList = [{
    name:'make dinner',
    dueDate:'2022-02-09'
},{
    name:'wash dishes',
    dueDate:'2022-12-22'
}];

renderTodoList();

function renderTodoList(){
    let todoListHTML = '';
    
    todoList.forEach((todoObject,index)=>{
        const {name,dueDate} = todoObject;
        const html = `
        <div>${name}</div>
        <div>${dueDate}</div>
        <button class="delete-todo js-delete-todo-button">Delete</button>
        `;
        todoListHTML += html;
    });
    document.querySelector('.js-todo-list').innerHTML = todoListHTML;
    document.querySelectorAll('.js-delete.todo-button').forEach((deleteButton,index)=>{
        deleteButton.addEventListener('click',()=>{
            todoList.splice(index,1);
            renderTodoList();
        });
    });
}

document.querySelector('.js-add-todo-button').addEventListener('click',()=>{
    addList();
});

function addList(){
    const text = document.querySelector('.info');
    const name = text.value;

    const date = document.querySelector('.js-due-date-input');
    const dueDate = date.value;

    todoList.push({
        name,
        dueDate
    });
    
    text.value = '';
    renderTodoList();
}

