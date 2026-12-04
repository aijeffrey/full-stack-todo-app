// alert("Hello");
// // ----------------------------------------------------------------------DATE HEADER------------------------------------------------
const today = document.querySelector(".today");

const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };

const todayDate = new Date().toLocaleDateString("en-AU", options);

today.innerHTML = todayDate;
//----------------------------------------------------------------------URLs------------------------------------------------
// const url = "https://full-stack-todo-app-backend2.vercel.app/todos"; //production - Vercel
const url = "https://full-stack-todo-app-bspi.onrender.com/todos"; // production - Render
// const url = "http://localhost:3000/todos"; // Dev

// ----------------------------------------------------------------------GET REQUEST------------------------------------------------
async function getTodos() {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const todos = await response.json();
    // console.log(todos);
    console.log(todos);
    const todoContainer = document.querySelector(".todo-items");
    todoContainer.innerHTML = "";
    todos.forEach((todo) => {
      console.log(todo);
      // Appends the new task as per the existing formatting
      const newTask = document.createElement("li");
      newTask.textContent = todo.text;

      const buttonDiv = document.createElement("div");
      buttonDiv.classList.add("btns");
      const deleteButton = document.createElement("button");
      deleteButton.innerHTML = "Delete";
      const updateButton = document.createElement("button");
      updateButton.innerHTML = "Update";

      buttonDiv.appendChild(deleteButton);
      buttonDiv.appendChild(updateButton);

      newTask.appendChild(buttonDiv);

      todoContainer.appendChild(newTask);

      //   delete button event listener
      deleteButton.addEventListener("click", function () {
        console.log("delete button clicked");
        deleteItem(todo._id);
      });
      //   update button event listener
      updateButton.addEventListener("click", function () {
        console.log("got clicked");
        updateItem(todo);
      });
    });
  } catch (error) {
    console.log(error);
  }
}
window.addEventListener("DOMContentLoaded", getTodos);

let isUpdating = false;

//
let todo;
const input = document.querySelector(".new-task");
input.addEventListener("change", (event) => {
  event.preventDefault();
  // console.log(event.target.value);
  todo = event.target.value;
});

// ----------------------------------------------------------------------POST REQUEST------------------------------------------------
const addButton = document.querySelector(".submit-btn");
addButton.addEventListener("click", async function (event) {
  event.preventDefault();
  //   postHandler();
  if (!isUpdating) {
    await postHandler();
  } else {
    await updateItem(newItem);
  }
});

async function postHandler() {
  try {
    const option = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: todo,
      }),
    };
    const response = await fetch(url, option);

    if (response.ok) {
      console.log("Successful");
      await getTodos();
    } else {
      console.log("Post request unsuccessful");
    }
  } catch (error) {
    console.log(error);
  } finally {
    document.querySelector(".new-task").value = "";
  }
}

// ----------------------------------------------------------------------DELETE REQUEST------------------------------------------------
async function deleteItem(id) {
  console.log(id);
  // url parameters
  const deleteUrl = `${url}/${id}`;
  //   console.log(url);

  try {
    const option = {
      method: "DELETE",
    };

    const ItemToBeDeleted = await fetch(deleteUrl, option);

    if (ItemToBeDeleted.ok) {
      console.log("Item has now been deleted");
      await getTodos();
    } else {
      console.log("Delete was unsuccessful");
    }
  } catch (error) {
    console.log(error);
  }
}

// ----------------------------------------------------------------------PUT REQUEST------------------------------------------------
async function updateItem(itemToUpdate) {
  console.log(itemToUpdate);

  const { _id, text } = itemToUpdate;

  isUpdating = true;

  const updateURL = `${url}/${_id}`;

  input.value = text;

  newItem = itemToUpdate;

  try {
    const option = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: todo,
      }),
    };

    const response = await fetch(updateURL, option);
    if (response.ok) {
      console.log("Update successful");
      await getTodos();
    } else {
      console.log("Update failed");
    }
  } catch (error) {
    console.log(error);
  }
}
