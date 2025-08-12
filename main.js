const form = document.querySelector(".add-form");
const itemList = document.querySelector("#items");
const filter = document.querySelector("#filter");

// Form submit event
form.addEventListener("submit", addItem);
// Delete event
itemList.addEventListener("click", removeItem);
// Filter event
filter.addEventListener("keyup", filterItem);

// Add item
// Add item
function addItem(e) {
  e.preventDefault();

  // Get input element
  const itemInput = document.querySelector("#item");
  const newItem = itemInput.value.trim();

  if (newItem === "") return; // Prevent adding empty items

  // Create new li element
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.appendChild(document.createTextNode(newItem));

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.appendChild(document.createTextNode("X"));

  // Append delete button to li
  li.appendChild(deleteBtn);

  // Add li to the list
  itemList.appendChild(li);

  // Clear input field after adding
  itemInput.value = "";
}

// Remove Item
function removeItem(e) {
  if (e.target.classList.contains("delete-btn")) {
    if (confirm("Are you sure?")) {
      const li = e.target.parentElement;
      itemList.removeChild(li);
    }
  }
}

// Filter Item
function filterItem(e) {
  // convert to lowecase
  const text = e.target.value.toLowerCase();

  // get lis
  const items = itemList.getElementsByTagName("li");

  // convert to array
  Array.from(items).forEach(function (item) {
    const itemName = item.firstChild.textContent;
    if (itemName.toLowerCase().indexOf(text) != -1) {
      item.style.display = "flex"; //Show matched item
    } else {
      item.style.display = "none"; // hide unmatched item
    }
  });
}
