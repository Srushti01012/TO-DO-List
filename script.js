function updateCount() {
    let count = document.querySelectorAll("#taskList li").length;
    document.getElementById("taskCount").innerText = `Tasks: ${count}`;
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${task}</span>
        <button class="delete-btn">Delete</button>
    `;

    
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    
    li.querySelector(".delete-btn").addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        updateCount();
    });

    document.getElementById("taskList").appendChild(li);

    input.value = "";
    updateCount();
}


document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});