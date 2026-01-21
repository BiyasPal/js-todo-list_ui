const inputBox = document.getElementById("input-box");
const taskList =document.getElementById("list-container");
const addBtn = document.getElementById("todo-btn");


function addTask(){
    const taskText = inputBox.value.trim();

    if(taskText ===""){
        alert("Please Enter a Task !");
        return;
    }

   const li = document.createElement("li");
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="todo-checkbox">
            <span class="task-text">${taskText}</span>
        </div>
        <button class="dltBtn">\u00d7</button>
    `;
taskList.appendChild(li);
    inputBox.value = "";

    li.querySelector(".dltBtn").addEventListener("click", () => li.remove());
}

addBtn.addEventListener("click", addTask);
inputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
})

document.addEventListener("click", (e) => {
  let btn;

  if (e.target.classList.contains("dltBtn")) {
    btn = e.target;
  } else if (e.target.parentElement.classList.contains("dltBtn")) {
    btn = e.target.parentElement;
  } else {
    return;
  }

  btn.parentElement.parentElement.remove();
});
