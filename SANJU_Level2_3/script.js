let dragItem = null;

// add task
function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    let level = document.getElementById("level").value;

    if (task == "") return;

    let li = document.createElement("li");
    li.innerText = task + " (" + level + ")";

    li.setAttribute("draggable", "true");

    // priority color
    li.classList.add(level.toLowerCase());

    // drag
    li.addEventListener("dragstart", function () {
        dragItem = li;
    });

    li.addEventListener("dragover", function (e) {
        e.preventDefault();
    });

    li.addEventListener("drop", function () {
        let parent = li.parentNode;
        parent.insertBefore(dragItem, li);
    });

    // complete button
    let doneBtn = document.createElement("button");
    doneBtn.innerText = "Done";

    doneBtn.onclick = function () {
        li.classList.add("done");
        document.getElementById("done").appendChild(li);
    };

    // edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function () {
        let newTask = prompt("Edit task:", task);
        if (newTask) {
            li.firstChild.nodeValue = newTask + " (" + level + ")";
        }
    };

    // delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(doneBtn);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    document.getElementById("pending").appendChild(li);

    input.value = "";
}

// search
function searchTask() {
    let value = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("li");

    items.forEach(function (li) {
        if (li.innerText.toLowerCase().includes(value)) {
            li.style.display = "";
        } else {
            li.style.display = "none";
        }
    });
}

// dark mode
function darkMode() {
    document.body.classList.toggle("dark");
}