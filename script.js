let arr = [];
let delay = 200;
let bars = [];
let isPaused = false;
let isSorting = false;
let stepCount = 0;

/* Step Counter */
function updateStepCounter() {
  const el = document.getElementById("stepCount");
  el.innerText = "Steps: " + stepCount;
  el.classList.add("bump");
  setTimeout(() => el.classList.remove("bump"), 200);
}
function resetSteps() {
  stepCount = 0;
  updateStepCounter();
  updateProgress(0);
}

/* Array Chips */
function updateArrayValues() {
  const container = document.getElementById("arrayValues");
  container.innerHTML = "";
  arr.forEach(val => {
    const chip = document.createElement("div");
    chip.classList.add("array-chip");
    chip.innerText = val;
    container.appendChild(chip);
  });
}

/* Progress Bar */
function updateProgress(percent) {
  document.getElementById("progressBar").style.width = percent + "%";
}

/* Pause Handling */
async function checkPause() {
  while (isPaused) {
    await sleep(100);
  }
}

/* Generate Random Bars */
function generateBars(size) {
  if (!size) {
    size = parseInt(document.getElementById("arraySize").value) || 20;
  }

  arr = [];
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 100) + 1);
  }

  // Array type handling
  const type = document.getElementById("arrayType").value;
  if (type === "ascending") arr.sort((a, b) => a - b);
  if (type === "descending") arr.sort((a, b) => b - a);
  if (type === "nearly") {
    arr.sort((a, b) => a - b);
    let i = Math.floor(Math.random() * size);
    let j = Math.floor(Math.random() * size);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (type === "fewunique") {
    arr = Array.from({ length: size }, () => Math.floor(Math.random() * 5) * 20);
  }

  drawBars();
  resetSteps();
}

/* Load Custom Array */
function loadArray() {
  let input = document.getElementById("arrayInput").value;
  if (input.trim() !== "") {
    arr = input.split(",").map(num => parseInt(num.trim())).filter(n => !isNaN(n));
    if (arr.length === 0) return;

    isSorting = false;
    isPaused = false;
    document.getElementById("pauseBtn").innerText = "Pause";
    drawBars();
    resetSteps();
  }
}

/* Draw Bars */
function drawBars() {
  const barsContainer = document.getElementById("bars");
  barsContainer.innerHTML = "";
  const maxVal = Math.max(...arr);
  const barWidth = (90 / arr.length);

  bars = arr.map((val, i) => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = (val / maxVal) * 100 + "%";
    bar.style.width = barWidth + "%";
    bar.style.left = (i * barWidth) + "%";
    barsContainer.appendChild(bar);
    return bar;
  });

  updateArrayValues();
}

/* Helpers */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* Smooth Swap Animation */
async function swap(i, j) {
  await checkPause();

  // Swap array values
  [arr[i], arr[j]] = [arr[j], arr[i]];

  // Swap DOM positions smoothly
  let tempLeft = bars[i].style.left;
  bars[i].style.left = bars[j].style.left;
  bars[j].style.left = tempLeft;

  // Swap references in bars array
  [bars[i], bars[j]] = [bars[j], bars[i]];

  stepCount++;
  updateStepCounter();
  updateArrayValues();

  await sleep(delay); // wait for transition
}

/* Bubble Sort */
async function bubbleSort() {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        await swap(j, j + 1);
      }
      updateProgress(((i * n + j) / (n * n)) * 100);
      await sleep(delay);
    }
  }
}

/* Selection Sort */
async function selectionSort() {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
      updateProgress(((i * n + j) / (n * n)) * 100);
      await sleep(delay);
    }
    if (minIdx !== i) await swap(i, minIdx);
  }
}

/* Insertion Sort */
async function insertionSort() {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      await swap(j, j + 1);
      j--;
    }
    updateProgress((i / n) * 100);
    await sleep(delay);
  }
}

/* Merge Sort */
async function mergeSortHelper(l, r) {
  if (l >= r) return;
  let mid = Math.floor((l + r) / 2);
  await mergeSortHelper(l, mid);
  await mergeSortHelper(mid + 1, r);
  await merge(l, mid, r);
}

async function merge(l, mid, r) {
  let left = arr.slice(l, mid + 1);
  let right = arr.slice(mid + 1, r + 1);
  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    await checkPause();
    if (left[i] <= right[j]) {
      updateBarHeight(k, left[i]);
      i++;
    } else {
      updateBarHeight(k, right[j]);
      j++;
    }
    k++;
    stepCount++;
    updateStepCounter();
    updateArrayValues();
    updateProgress(((k / arr.length) * 100));
    await sleep(delay);
  }

  while (i < left.length) {
    updateBarHeight(k++, left[i++]);
    stepCount++;
    updateStepCounter();
    updateArrayValues();
    await sleep(delay);
  }

  while (j < right.length) {
    updateBarHeight(k++, right[j++]);
    stepCount++;
    updateStepCounter();
    updateArrayValues();
    await sleep(delay);
  }
}

async function mergeSort() {
  await mergeSortHelper(0, arr.length - 1);
}

/* Quick Sort */
async function quickSortHelper(low, high) {
  if (low < high) {
    let pi = await partition(low, high);
    await quickSortHelper(low, pi - 1);
    await quickSortHelper(pi + 1, high);
  }
}
async function partition(low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      await swap(i, j);
    }
    updateProgress(((j / arr.length) * 100));
    await sleep(delay);
  }
  await swap(i + 1, high);
  return i + 1;
}
async function quickSort() {
  await quickSortHelper(0, arr.length - 1);
}

/* Celebration */
function showCompletion() {
  const msg = document.getElementById("completion");
  msg.innerText = "🎉 Sorting Complete!";
  msg.classList.add("show");

  bars.forEach(bar => {
    bar.style.animation = "rainbow 2s infinite alternate";
  });

  setTimeout(() => {
    msg.classList.remove("show");
    bars.forEach(bar => bar.style.animation = "");
  }, 3000);
}

/* Start Sorting */
async function startSort() {
  if (isSorting) return;
  isSorting = true;
  delay = 510 - document.getElementById("speed").value;
  resetSteps();

  let algorithm = document.getElementById("algorithm").value;
  if (algorithm === "bubble") await bubbleSort();
  else if (algorithm === "selection") await selectionSort();
  else if (algorithm === "insertion") await insertionSort();
  else if (algorithm === "merge") await mergeSort();
  else if (algorithm === "quick") await quickSort();

  isSorting = false;
  showCompletion();
}

/* Reset */
function resetBars() {
  drawBars();
  resetSteps();
}

/* Pause */
function togglePause() {
  if (!isSorting) return;
  isPaused = !isPaused;
  document.getElementById("pauseBtn").innerText = isPaused ? "Resume" : "Pause";
}

/* Dark Mode */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
function updateBarHeight(index, value) {
  arr[index] = value;
  const maxVal = Math.max(...arr);
  bars[index].style.height = (value / maxVal) * 100 + "%";
}


/* Init */
generateBars();