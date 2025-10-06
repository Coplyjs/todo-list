class Task {
    constructor(description){
        this.descrption = description
        this.completed = completed
    }

    toggleComplete(){
        this.completed = !this.completed
    }
}

class taskManager{
    constructor(){
        this.tasks = [];
    }


    addTask(description){
        const task = new Task(description);
        this.tasks.push(task);
        this.displayTask();
    }

    removeTask(index){
        this.tasks.splice(index, 1)
        this.displayTask()
    }

    toggleTaskCompletion(index){
        this.tasks[index].toggleComplete()
        this.displayTask()
    }

    displayTask(){
        const taskList = document.getElementById('task-list')
        taskList.innerHTML = ''

        this.tasks.forEach((task, index) => {
            const taskItem = document.createElement('li')
            taskItem.className = task.completed ? 'completed' : ''
            
        })
    }
}