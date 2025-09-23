// added daily task

document.getElementById('added-btn')
    .addEventListener('click', function(e){
        e.preventDefault();
        const taskInput = document.getElementById('task-value').value;
        console.log(taskInput);
})