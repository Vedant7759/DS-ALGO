// ================= Stack Code (No Change) =================
const stackContainer = document.getElementById("stackContainer");
const input = document.getElementById("valueInput");
const sizeInput = document.getElementById("sizeInput");

let stack = [];
let highlightTop = false;
let maxSize = 10;

sizeInput && sizeInput.addEventListener("change", () => {
  const val = parseInt(sizeInput.value);
  if (!isNaN(val) && val > 0 && val <= 50) {
    maxSize = val;
    clearStack();
  } else {
    maxSize = 10;
    clearStack();
  }
});

function renderStack() {
  stackContainer.innerHTML = "";
  if (stack.length === 0) {
    const placeholder = document.createElement("p");
    placeholder.className = "placeholder";
    placeholder.textContent = "Stack is empty";
    stackContainer.appendChild(placeholder);
    return;
  }
  stack.forEach((val, idx) => {
    const el = document.createElement("div");
    el.className = "stack-element";
    el.textContent = val;
    if (idx === stack.length - 1 && highlightTop) {
      el.classList.add("highlight");
    }
    stackContainer.appendChild(el);
  });
}

function pushElement() {
  const val = input.value.trim();
  if (val === "") return;
  if (stack.length >= maxSize) {
    alert("⚠️ Stack Overflow! Maximum size is " + maxSize);
    return;
  }
  stack.push(val);
  input.value = "";
  highlightTop = false;
  renderStack();
}

function popElement() {
  if (stack.length === 0) {
    alert("⚠️ Stack Underflow!");
    return;
  }
  const elements = stackContainer.querySelectorAll(".stack-element");
  const lastEl = elements[elements.length - 1];
  lastEl.classList.add("removed");
  setTimeout(() => {
    stack.pop();
    highlightTop = false;
    renderStack();
  }, 500);
}

function peekElement() {
  if (stack.length === 0) {
    alert("⚠️ Stack is Empty!");
    return;
  }
  highlightTop = true;
  renderStack();
}

function clearStack() {
  stack = [];
  highlightTop = false;
  renderStack();
}

document.getElementById("pushBtn").addEventListener("click", pushElement);
document.getElementById("popBtn").addEventListener("click", popElement);
document.getElementById("peekBtn").addEventListener("click", peekElement);
document.getElementById("clearBtn").addEventListener("click", clearStack);

renderStack();


// ================= Queue Code (New) =================
const queueContainer = document.getElementById("queueContainer");
const queueInput = document.getElementById("queueValueInput");
const queueSizeInput = document.getElementById("queueSizeInput");

let queue = [];
let highlightFront = false;
let highlightRear = false;
let queueMaxSize = 10;

queueSizeInput && queueSizeInput.addEventListener("change", () => {
  const val = parseInt(queueSizeInput.value);
  if (!isNaN(val) && val > 0 && val <= 50) {
    queueMaxSize = val;
    clearQueue();
  } else {
    queueMaxSize = 10;
    clearQueue();
  }
});

function renderQueue() {
  queueContainer.innerHTML = "";
  if (queue.length === 0) {
    const placeholder = document.createElement("p");
    placeholder.className = "placeholder";
    placeholder.textContent = "Queue is empty";
    queueContainer.appendChild(placeholder);
    return;
  }
  queue.forEach((val, idx) => {
    const el = document.createElement("div");
    el.className = "queue-element";
    el.textContent = val;
    if (idx === 0 && highlightFront) el.classList.add("highlight");
    if (idx === queue.length - 1 && highlightRear) el.classList.add("highlight");
    queueContainer.appendChild(el);
  });
}

function enqueueElement() {
  const val = queueInput.value.trim();
  if (val === "") return;
  if (queue.length >= queueMaxSize) {
    alert("⚠️ Queue Overflow! Maximum size is " + queueMaxSize);
    return;
  }
  queue.push(val);
  queueInput.value = "";
  highlightFront = false;
  highlightRear = false;
  renderQueue();
}

function dequeueElement() {
  if (queue.length === 0) {
    alert("⚠️ Queue Underflow!");
    return;
  }
  const elements = queueContainer.querySelectorAll(".queue-element");
  const firstEl = elements[0];
  firstEl.classList.add("removed");
  setTimeout(() => {
    queue.shift();
    highlightFront = false;
    highlightRear = false;
    renderQueue();
  }, 500);
}

function frontElement() {
  if (queue.length === 0) {
    alert("⚠️ Queue is Empty!");
    return;
  }
  highlightFront = true;
  highlightRear = false;
  renderQueue();
}

function rearElement() {
  if (queue.length === 0) {
    alert("⚠️ Queue is Empty!");
    return;
  }
  highlightRear = true;
  highlightFront = false;
  renderQueue();
}

function clearQueue() {
  queue = [];
  highlightFront = false;
  highlightRear = false;
  renderQueue();
}

document.getElementById("enqueueBtn").addEventListener("click", enqueueElement);
document.getElementById("dequeueBtn").addEventListener("click", dequeueElement);
document.getElementById("frontBtn").addEventListener("click", frontElement);
document.getElementById("rearBtn").addEventListener("click", rearElement);
document.getElementById("clearQueueBtn").addEventListener("click", clearQueue);

renderQueue();
