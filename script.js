const table = [
    { id: 1, task: "to do 1", taskState: false },
    { id: 2, task: "to do 2", taskState: true }
];

const addBtn = document.createElement("button");
addBtn.textContent = "Ajouter une tache";
addBtn.addEventListener("click", addToDoTask)
document.body.appendChild(addBtn);

const title = document.createElement("h1");
title.textContent = "Liste des taches";
document.body.appendChild(title);

function createTodoTable() {
    const existingTable = document.getElementById("TaskTable");
    if (existingTable) existingTable.remove();

    const tableElement = document.createElement("table");
    tableElement.setAttribute("id", "TaskTable");
    tableElement.style.border = "1px solid black";
    tableElement.style.borderCollapse = "collapse";

    const headerRow = document.createElement("tr");
    const headers = ["ID", "Task", "Status", "Editer", "Supprimer"];

    headers.forEach(headerText => {
        const th = document.createElement("th");
        th.textContent = headerText;
        th.style.border = "1px solid black";
        th.style.padding = "8px";
        th.style.backgroundColor = "#f2f2f2";
        headerRow.appendChild(th);
    });
    tableElement.appendChild(headerRow);

    table.forEach(item => {
        const row = document.createElement("tr");

        const place = document.createElement("td");
        place.textContent = item.id;
        place.setAttribute("id", `id-${item.id}`);
        place.style.border = "1px solid black";
        place.style.padding = "8px";
        row.appendChild(place);

        const task = document.createElement("td");
        task.textContent = item.task;
        task.style.border = "1px solid black";
        task.style.padding = "8px";
        row.appendChild(task);

        const status = document.createElement("td");
        status.textContent = item.taskState ? "Completed" : "Pending";
        status.style.border = "1px solid black";
        status.style.padding = "8px";
        status.style.color = item.taskState ? "green" : "red";
        row.appendChild(status);

        const editer = document.createElement("td");
        editer.style.border = "1px solid black";
        editer.style.padding = "8px";
        const editerBtn = document.createElement("button");
        editerBtn.textContent = "Editer";
        editerBtn.addEventListener("click", () => editToDoTask(item.id));
        editer.appendChild(editerBtn);
        row.appendChild(editer);

        const supprimer = document.createElement("td");
        supprimer.style.border = "1px solid black";
        supprimer.style.padding = "8px";
        const supprimerBtn = document.createElement("button");
        supprimerBtn.textContent = "Supprimer";
        supprimerBtn.addEventListener("click", () => deleteToDoTask(item.id));
        supprimer.appendChild(supprimerBtn);
        row.appendChild(supprimer);

        tableElement.appendChild(row);
    });
    document.body.appendChild(tableElement);
}

function editToDoTask(id) {
    const taskIndex = table.findIndex(item => item.id === id);

    const newTask = prompt("Enter new task name:", table[taskIndex].task);
    const newStatus = confirm("Is the task completed? [OK => Completed, Cancel => Pending]");

    if (newTask !== null && newTask.trim() !== "") {
        table[taskIndex].task = newTask;
        table[taskIndex].taskState = newStatus;
        createTodoTable();
    }
}

function deleteToDoTask(id) {
    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (confirmDelete) {
        const taskIndex = table.findIndex(item => item.id === id);
        if (taskIndex !== -1) {
            table.splice(taskIndex, 1);
            createTodoTable();
        }
    }
}

function addToDoTask() {
    const taskIndex = table.length + 1;
    const newTask = prompt("Enter new task name:");
    table.push({ id: taskIndex, task: newTask, taskState: false });
    createTodoTable();
}

createTodoTable();