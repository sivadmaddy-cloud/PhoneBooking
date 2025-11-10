// Selecting Elements//
const addbutton = document.getElementById("add-btn");
const displaycontact = document.querySelector(".contacts-display");
const visibilityprofile = document.querySelector(".contacts-detail")

//Fetch and show all the contacts

  

async function getContactAll() { 
  try {
    const res = await fetch("https://6911ea0552a60f10c81fcdd1.mockapi.io/contact");
    const data = await res.json(); // 
    displaycontact.innerHTML = "";

    data.forEach((contact) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; box-shadow: 2px 2px 5px gray; padding: 10px; margin: 10px 0; border-radius: 10px;">
          <div style="display: flex; column-gap: 10px; align-items: center;">
            <img src="${contact.image}" alt="profile image" width="50px" height="50px" style="border-radius: 50%;">
            <div>
              <b>${contact.username}</b>
              <p style="color: gray;">${contact.contactno}</p>
            </div>
          </div>
          <button onclick="deleteContact(${contact.id})" style="background:red;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">Delete</button>
        </div>
      `;

      // Show contact details when clicked
      div.addEventListener("click", () => showContactDetail(contact));
      displaycontact.appendChild(div);
    });
  } catch (err) {
    console.error("Error fetching contacts:", err);
  }
}



//add contact
addbutton.addEventListener("click", async () => {
  const username = prompt("Enter contact name:");
  const contactno = prompt("Enter contact number:");
  const image = prompt("Enter image URL:");

  if (username && contactno && image) {
    await fetch("https://6911ea0552a60f10c81fcdd1.mockapi.io/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username, contactno, image }),
    });
    alert("New contact added!");
    getContactAll();
  } else {
    alert("Please fill all fields.");
  }
});

// Edit contact
async function editContact(id, oldName, oldNumber, oldImage) {
  const newName = prompt("Enter the name:", oldName);
  const newNumber = prompt("Enter the number:", oldNumber);
  const newImage = prompt("Enter image URL:", oldImage);

  if (newName && newNumber && newImage) {
    await fetch(`https://6911ea0552a60f10c81fcdd1.mockapi.io/contact/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: newName,
        contactno: newNumber,
        image: newImage,
      }),
    });
    alert("Contact updated!");
    getContactAll();
  }
}

// Delete contact
async function deleteContact(id) {
  if (confirm("Delete this contact?")) {
    await fetch(`https://6911ea0552a60f10c81fcdd1.mockapi.io/contact/${id}`, {
      method: "DELETE",
    });
    alert("Contact deleted!");
    visibilityprofile.innerHTML = "";
    getContactAll();
  }
}

// Initial fetch
getContactAll();