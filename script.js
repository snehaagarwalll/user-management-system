const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET ALL USERS
function getAllUsers() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => displayOutput(data));
}

// GET USER BY ID
function getUserById() {
  const id = document.getElementById("getUserId").value.trim();

  if (!id) {
    alert("Please enter User ID");
    return;
  }

  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(data => displayOutput(data));
}

// POST USER
function addUser() {
  const name = document.getElementById("postName").value.trim();
  const email = document.getElementById("postEmail").value.trim();

  if (!name || !email) {
    alert("Please enter Name and Email");
    return;
  }

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  })
    .then(res => res.json())
    .then(data => displayOutput(data));
}

// PUT USER
function updateUser() {
  const id = document.getElementById("putId").value.trim();
  const name = document.getElementById("putName").value.trim();
  const email = document.getElementById("putEmail").value.trim();

  if (!id || !name || !email) {
    alert("Please fill all fields");
    return;
  }

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, name, email })
  })
    .then(res => res.json())
    .then(data => displayOutput(data));
}

// DELETE USER
function deleteUser() {
  const id = document.getElementById("deleteId").value.trim();

  if (!id) {
    alert("Please enter User ID");
    return;
  }

  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
    .then(res => {
      if (res.ok) {
        displayOutput({ message: `User with ID ${id} deleted successfully` });
      }
    });
}

// DISPLAY RESPONSE
function displayOutput(data) {
  document.getElementById("output").innerHTML =
    `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}
