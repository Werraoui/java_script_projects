let tasks = [
    {
        "name" :"writing paragraph",
        "date" : "12/05/2025",
        "is_done" : false
    },
    {
        "name" :"cleaning",
        "date" : "13/05/2025",
        "is_done" : false
    },
    {
        "name" :"writing story ",
        "date" : "11/05/2025",
        "is_done" : true
    }

]
tasks = JSON.parse(localStorage.getItem("tasks"))
function display_tasks()
{
    let index = 0
    document.getElementById("tasks-table").innerHTML = ""
    for (task of tasks)
    {
       
        let content = 
        `
                <div class="${(task.is_done == true) ? 'done': 'task' }">
                    <div class="task_infos">
                        <h2>${task.name} </h2>
                        <h3>${task.date}</h3>
                    </div>
                    <div class="task_actions">
                        <button onclick="deletetask(${index})" class="delete"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="rgb(45, 5, 45)"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
                        <button onclick="updatetask(${index})"class="update"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="rgb(45, 5, 45)"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg></button>
                        ${(task.is_done)?
                        `
                        <button onclick="checktask(${index})" class="check_complete"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#008000"><path d="m381-240 424-424-57-56-368 367-169-170-57 57 227 226Zm0 113L42-466l169-170 170 170 366-367 172 168-538 538Z"/></svg></button>
                        `:`
                        <button onclick="checktask(${index})" class="check_complete"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="rgb(45, 5, 45)"><path d="m424-312 282-282-56-56-226 226-114-114-56 56 170 170ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0-560v560-560Z"/></svg></button>
                        `}
                    </div>
                </div>
        `
        document.getElementById("tasks-table").innerHTML += content
        index += 1
        

    }
}
display_tasks()

/*add task */ 
document.getElementById("add").addEventListener("click",function()
{
    let task_name = prompt("add a title for your new task")
    let now = new Date()
    let date = now.getDate() + "/"+(now.getMonth()+1)+"/"+ now.getFullYear()

    let new_task = {
        "name" :task_name,
        "date" : date,
        "is_done" : false
    }
    tasks.push(new_task) 
    edit_local_storage(tasks)
    display_tasks()
})
/*delete task */
function deletetask(index)
{   
    let x = confirm("are you sure you want to delete the task")
    if (x == true)
    {
        tasks.splice(index,1) //takes 2 para the index and how many items do you to delete startimg this index
        edit_local_storage(tasks)
        display_tasks()

    }
    

}
/*update task*/
function updatetask(index)
{
    let new_name = prompt("enter the new name")
    let now = new Date()
    let new_date = now.getDate() + "/"+(now.getMonth()+1)+"/"+ now.getFullYear()
    tasks[index].name = new_name
    tasks[index].date = new_date
    edit_local_storage(tasks)
    display_tasks()
}
function checktask(index)
{
    tasks[index].is_done = !tasks[index].is_done
    edit_local_storage(tasks)
    display_tasks()
}
//============local storage function=======///
function edit_local_storage(tasks)
{
    let tasks_string = JSON.stringify(tasks)
    localStorage.setItem("tasks",tasks_string)
}
