var dados = [{
    id: 1,
    taskName: "Estudar JavaScript",
    taskDescription: "Revisar funções e arrays",
    taskPrio: "Alta",
    taskDueDate: "2026-04-15"
},
{
    id: 2,
    taskName: "Fazer exercícios SQL",
    taskDescription: "Praticar JOIN e GROUP BY",
    taskPrio: "Média",
    taskDueDate: "2026-04-18"
},
{
    id: 3,
    taskName: "Treinar Python",
    taskDescription: "Pandas e gráficos",
    taskPrio: "Baixa",
    taskDueDate: "2026-04-20"
}
]
const adicionar = () => {
    const taskForm = document.getElementById("taskForm");
    const taskList = document.getElementById("taskList");
    const taskName = document.getElementById("taskName").value;
    const taskDescription = document.getElementById("taskDescription").value;
    const taskPrio = document.getElementById("taskPrio").value;
    const taskDueDate = document.getElementById("taskDueDate").value;
    if (taskName && taskDescription && taskPrio && taskDueDate) {
        const id = Date.now();
        const item = {
            id: id,
            taskName: taskName,
            taskDescription: taskDescription,
            taskPrio: taskPrio,
            taskDueDate: taskDueDate
        }
        dados.push(item);
        renderTasks(item);
        taskForm.reset();
    } else {
        alert("Preencha todos os campos!");
    }
}

function renderTasks(item) {
    const tbody = document.getElementById("taskTableBody");
    const tr = document.createElement("tr");
    tr.id = `task-${item.id}`;
    tr.innerHTML = `
        <td>${item.taskName}</td>
        <td>${item.taskDescription}</td>
        <td>${item.taskPrio}</td>
        <td>${item.taskDueDate}</td>
        <td>
        <button onclick="editTask(${item.id})">Editar</button>
        <button onclick="deleteTask(${item.id})">Excluir</button>
        </td>  
    `;
    tbody.appendChild(tr);
}

function deleteTask(id) {
    dados = dados.filter(item => item.id !== id);
    const taskDiv = document.getElementById(`task-${id}`);
    if (taskDiv) {
        taskDiv.remove();
    }
}

function editTask(id) {
    const task = dados.find(item => item.id === id);
    if (task) {
        document.getElementById("taskName").value = task.taskName;
        document.getElementById("taskDescription").value = task.taskDescription;
        document.getElementById("taskPrio").value = task.taskPrio;
        document.getElementById("taskDueDate").value = task.taskDueDate;
        deleteTask(id);
    }
}