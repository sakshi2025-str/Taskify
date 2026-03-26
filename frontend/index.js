const item = document.querySelector("#item");
const toDoBox = document.querySelector("#to-do-box");

// =====================
// LOCALSTORAGE FUNCTIONS
// =====================

const saveToStorage = () => {
    const tasks = [];
    document.querySelectorAll("#to-do-box li").forEach((li) => {
        tasks.push({
            text: li.querySelector(".task-text").textContent,
            category: li.querySelector(".category").textContent,
            done: li.classList.contains("done")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

const loadFromStorage = () => {
    const saved = localStorage.getItem("tasks");
    if (!saved) return;
    const tasks = JSON.parse(saved);
    tasks.forEach((task) => {
        createListItem(task.text, task.category, task.done);
    });
};

// =====================
// GROQ API FUNCTIONS
// =====================

const callGroq = async (prompt, maxTokens = 30) => {
    const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, maxTokens })
    });
    const data = await response.json();
    return data.result;
};

const cleanInput = async (taskText) => {
    try {
        return await callGroq(
            `Fix this task text: correct spelling, expand short forms, and capitalize properly.
             Reply with ONLY the fixed text, nothing else.
             Examples:
             "call mom tmrw" → "Call Mom Tomorrow"
             "buy mlk n eggs" → "Buy Milk and Eggs"
             "finish hw" → "Finish Homework"
             Task: "${taskText}"`
        );
    } catch (error) {
        console.error("Clean Error:", error.message);
        return taskText;
    }
};

const getCategory = async (taskText) => {
    try {
        return await callGroq(
            `Categorize this task into one emoji + one word category.
             Reply with ONLY the emoji and category, nothing else.
             Examples: "🛒 Shopping", "💪 Health", "📚 Study", "💼 Work"
             Task: "${taskText}"`,
            20
        );
    } catch (error) {
        console.error("Category Error:", error.message);
        return "📝 General";
    }
};

// =====================
// CREATE LIST ITEM
// =====================

const createListItem = (taskText, category, done = false) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
        <span class="task-text">${taskText}</span>
        <span class="category">${category}</span>
        <i class="fas fa-times"></i>
    `;

    if (done) listItem.classList.add("done");

    listItem.addEventListener("click", function () {
        this.classList.toggle("done");
        saveToStorage();
    });

    listItem.querySelector("i").addEventListener("click", function (event) {
        event.stopPropagation();
        listItem.remove();
        saveToStorage();
    });

    toDoBox.appendChild(listItem);
};

// =====================
// ADD NEW TASK
// =====================

const addToDo = async (taskText) => {
    const listItem = document.createElement("li");
    listItem.innerHTML = `
        <span class="task-text">⏳ processing...</span>
        <span class="category">⏳</span>
        <i class="fas fa-times"></i>
    `;
    toDoBox.appendChild(listItem);

    const [cleanedText, category] = await Promise.all([
        cleanInput(taskText),
        getCategory(taskText)
    ]);

    listItem.remove();
    createListItem(cleanedText, category);
    saveToStorage();
};

// =====================
// EVENT LISTENER
// =====================

item.addEventListener("keyup", function (event) {
    if (event.key == "Enter" && this.value.trim() !== "") {
        addToDo(this.value.trim());
        this.value = "";
    }
});

// =====================
// LOAD ON PAGE START
// =====================

loadFromStorage();