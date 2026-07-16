//All Veriables and DOC selection 
const addBtn = document.querySelector("#addBtn");
const formContainer = document.querySelector(".popup");
const form = document.querySelector(".form");
const imageInput = document.querySelector('input[placeholder="Image URL"]');
const nameInput = document.querySelector('input[placeholder="Name"]');
const townInput = document.querySelector('input[placeholder="Home Town"]');
const bookingInput = document.querySelector('input[placeholder="Purpose"]');
const stack = document.querySelector(".cardBox")
const upBtn = document.querySelector("#upBtn")
const downBtn = document.querySelector("#downBtn")
const createBtn = document.querySelector(".submit-btn");
const closeForm = document.querySelector(".close");
const category = document.querySelectorAll('input[name="category"]');
const blackBtn = document.querySelector(".black")
const purpleBtn = document.querySelector(".purple")
const orangeBtn = document.querySelector(".orange")
const greenBtn = document.querySelector(".green")
const loader = document.querySelector(".loader");
let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];




//Code Start here

function toggleUpDownBtns(count) {
  if (count <= 1) {
    upBtn.style.display = "none";
    downBtn.style.display = "none";
  } else {
    upBtn.style.display = "initial";
    downBtn.style.display = "initial";
  }
}

function toggleAdd(count) {
  if (count < 1) {
    stack.style.display="none"
    
  } else {
    
    stack.style.display="flex"
  }
}




function saveTolocalStorage(obj) {
  if (localStorage.getItem("tasks") === null) {
    let oldTask = [];
    oldTask.push(obj);
    localStorage.setItem("tasks", JSON.stringify(oldTask))
  } else {
    let oldTasks = localStorage.getItem("tasks")
    oldTasks = JSON.parse(oldTasks)
    oldTasks.push(obj)
    localStorage.setItem("tasks", JSON.stringify(oldTasks))
  }
}

addBtn.addEventListener("click", () => {
  formContainer.style.display = "flex";
})

closeForm.addEventListener("click", () => {
  formContainer.style.display = "none";
})

form.addEventListener("submit", (evt) => {
  evt.preventDefault()

  const imageUrl = imageInput.value.trim();
  const name = nameInput.value.trim();
  const town = townInput.value.trim();
  const purpose = bookingInput.value.trim();

  let selected = false;
  category.forEach((evt) => {
    if (evt.checked) selected = evt.value;
  })


  if (
    imageUrl === "" ||
    name === "" ||
    town === "" ||
    purpose === "" ||
    !selected
  ) {
    alert("Please fill all fields properly.");
    return;
  }
loader.style.display = "flex";
  createBtn.disabled = true; 
  const img = new Image();


 img.onload = () =>{
  loader.style.display = "none";
    createBtn.disabled = false;
  saveTolocalStorage({
    imageUrl,
    name,
    town,
    purpose,
    selected
  })
  form.reset();
  formContainer.style.display = "none";

  showCards();
}

 img.onerror = () => {
    alert("Invalid image URL. Please enter a working image link.");
  };
  img.src = imageUrl;
})


// Parent container
function showCards() {
  stack.innerHTML = ""
  let allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  toggleUpDownBtns(allTasks.length);
  toggleAdd(allTasks.length)

  allTasks.forEach((task) => {
    // Card
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.priority = task.selected;

    // Profile Image
    const img = document.createElement("img");
    img.src = task.imageUrl;
    img.className = "profile";
    img.alt = "profile"

    // Name
    const h2 = document.createElement("h2");
    h2.textContent = task.name;

    // Details
    const details = document.createElement("div");
    details.className = "details";

    const left = document.createElement("div");
    const p1 = document.createElement("p");
    p1.textContent = "Home Town";
    const p2 = document.createElement("p");
    p2.textContent = "Purpose";
    const p7 = document.createElement("p");
    p7.textContent = "Category";
    left.append(p1, p2, p7);

    const right = document.createElement("div");
    right.className = "rightText";
    const p3 = document.createElement("p");
    p3.textContent = task.town;
    const p4 = document.createElement("p");
    p4.textContent = task.purpose;
    const p5 = document.createElement("p");
    p5.textContent = task.selected
    right.append(p3, p4, p5);

    details.append(left, right);

    // Buttons
    const btns = document.createElement("div");
    btns.className = "btns";

    // Call Button
    const callBtn = document.createElement("button");
    callBtn.className = "call";
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-phone";
    callBtn.append(icon, document.createTextNode(" Call"));

    // Message Button
    const msgBtn = document.createElement("button");
    msgBtn.className = "msg";
    msgBtn.textContent = "Message";

    btns.append(callBtn, msgBtn);

    // Assemble card
    card.append(img, h2, details, btns);

    // Add
    document.querySelector(".cardBox").appendChild(card);
  })
}
showCards();



upBtn.addEventListener("click", function () {
  let lastChild = stack.lastElementChild;
  if (lastChild) {
    {
      stack.insertBefore(lastChild, stack.firstElementChild);
    }
  }
})

downBtn.addEventListener("click", function () {
  let firstChild = stack.firstElementChild;
  stack.appendChild(firstChild);
})



