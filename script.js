const API_URL = "http://localhost:4000/users";
const tableBody = document.querySelector("#userTable tbody");
const form = document.getElementById("userForm");

// Load Users
async function loadUsers() {
  const res = await fetch(API_URL);
  const users = await res.json();
  tableBody.innerHTML = "";
  users.forEach(user => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.username}</td>
      <td>${user.city}</td>
      <td>${user.phone}</td>
      <td>${user.company}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editUser(${user.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add User (POST)
form.addEventListener("submit", async (e) => {
    e.preventDefault();
  
    const newId = document.getElementById("id").value;
  
    // 1. Get all users
    const res = await fetch(API_URL);
    const users = await res.json();
  
    // 2. Check if ID already exists
    const idExists = users.some(user => user.id === newId);
    if (idExists) {
      alert("❌ ID already exists! Please choose a unique ID.");
      return; // stop execution
    }
  
    // 3. If unique, create new user
    const newUser = {
      id: newId,
      username: document.getElementById("username").value,
      city: document.getElementById("city").value,
      phone: document.getElementById("phone").value,
      company: document.getElementById("company").value
    };
  
    await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newUser)
    });
  
    form.reset();
    loadUsers();
  });
  

// Delete User (DELETE)
async function deleteUser(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadUsers();
}

// Edit User (PUT)
async function editUser(id) {
  const username = prompt("Enter new username:");
  const city = prompt("Enter new city:");
  const phone = prompt("Enter new phone:");
  const company = prompt("Enter new company:");

  if (username && city && phone && company) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ id, username, city, phone, company })
    });
    loadUsers();
  }
}

// Initial Load
loadUsers();
 