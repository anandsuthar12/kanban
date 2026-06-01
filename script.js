let showbtn = document.querySelector("#show-overlay-btn");
let addtaskbtn = document.querySelector("#add-task-btn");

let overlay = document.querySelector(".overlay");

let title = document.querySelector("#overlay_input");
let caption = document.querySelector("#overlay_textarea");

let isdragging = false;

let parent_todo = document.querySelector("#To-Do");
let parent_progress = document.querySelector("#In-Progress");
let parent_done = document.querySelector("#Done");

let majorBoxes = document.querySelectorAll(".boxes");

// minorBoxes to insert tasks

let minorBoxes = document.querySelectorAll(".task-box");

let todo_tasks = document.querySelectorAll(".task-todo");
let progress_tasks = document.querySelectorAll(".task-progress");
let done_tasks = document.querySelectorAll(".task-done");

let todoCount = document.querySelector("#todoCount");
let progressCount = document.querySelector("#progressCount");
let doneCount = document.querySelector("#doneCount");

todoCount.innerHTML = 0;
progressCount.innerHTML = 0;
doneCount.innerHTML = 0;

// pushes the data first into array of obj then render accordingly

let todo_data = [];
let progress_data = [];
let done_data = [];

let previousSec = {
  parent: undefined,
  idx: undefined,
};

let nextSec = {
  parent: undefined,
};

// crr sections observe that where our currently mouse is
// and observe that where we droped our task
// using this crrIdx we select our minor box from minorBoxes nodelist and add

let crrSec;

// functions

function intial_render() {
  re_render(todo_data, 0);
  re_render(progress_data, 1);
  re_render(done_data, 2);
}

// intial_render()

function re_render(dets, idx) {
  let clutter = "";
  dets.forEach((ech, idx) => {
    clutter += `  <div draggable="true" class="task task-todo" id=${idx}>
                      <h3 class="task-heading">${ech.obj_title}</h3>
                      <p>${ech.obj_caption}</p>
                      <button id=${idx}>delete</button>
                  </div>`;
  });

  minorBoxes[idx].innerHTML = clutter;
  basic();
}

function removeTask(parent, idx) {
  let data;
  let toAppendIdx;

  if (parent == "todo") {
    data = todo_data;
    toAppendIdx = 0;
  } else if (parent == "progress") {
    data = progress_data;
    toAppendIdx = 1;
  } else {
    data = done_data;
    toAppendIdx = 2;
  }

  data.splice(idx, 1);

  re_render(data, toAppendIdx);
}

function basic() {
  todo_tasks = document.querySelectorAll(".task-todo");
  progress_tasks = document.querySelectorAll(".task-progress");
  done_tasks = document.querySelectorAll(".task-done");

  // minorBoxes = document.querySelectorAll(".task-box");

  todoCount.innerHTML = todo_data.length;
  progressCount.innerHTML = progress_data.length;
  doneCount.innerHTML = done_data.length;

  addlistner();
}

function from({ parent, idx }) {
  // here idx is a string

  // console.log(parent,idx);

  let data;
  let toAppendIdx;

  if (parent == "todo") {
    data = todo_data;
    toAppendIdx = 0;
  } else if (parent == "progress") {
    data = progress_data;
    toAppendIdx = 1;
  } else {
    data = done_data;
    toAppendIdx = 2;
  }

  let temp = data[idx];

  data.splice(idx, 1);

  let clutter = ``;
  data.forEach((ech, idx) => {
    if (ech != undefined) {
      clutter += `  <div draggable="true" class="task task-${parent}" id=${idx}>
                      <h3 class="task-heading">${ech.obj_title}</h3>
                      <p>${ech.obj_caption}</p>
                      <button id=${idx}>delete</button>
                  </div>`;
    }
  });

  console.log(data);

  minorBoxes[toAppendIdx].innerHTML = clutter;

  // basic();

  to({ parent: nextSec.parent, temp: temp });
}

function to({ parent, temp }) {
  let data;
  let toAppend;

  if (parent == "todo") {
    data = todo_data;
    toAppend = 0;
  } else if (parent == "progress") {
    data = progress_data;
    toAppend = 1;
  } else {
    data = done_data;
    toAppend = 2;
  }

  if (temp != undefined) {
    data.push(temp);
  }

  console.log(data);

  let clutter = ``;
  data.forEach((ech, idx) => {
    if (ech != undefined) {
      clutter += `  <div draggable="true" class="task task-${parent}" id=${idx}>
                      <h3 class="task-heading">${ech.obj_title}</h3>
                      <p>${ech.obj_caption}</p>
                      <button id=${idx}>delete</button>
                  </div>`;
    }
  });

  minorBoxes[toAppend].innerHTML = clutter;

  basic();
}

// renders the todo_data
function render_todo(dets) {
  let clutter = ``;
  dets.forEach((ech, idx) => {
    clutter += `  <div draggable="true" class="task task-todo" id=${idx}>
                      <h3 class="task-heading">${ech.obj_title}</h3>
                      <p>${ech.obj_caption}</p>
                      <button id=${idx}>delete</button>
                  </div>`;
  });

  minorBoxes[0].innerHTML = clutter;

  todo_tasks = document.querySelectorAll(".task-todo");
  addlistner();
  todoCount.innerHTML = todo_data.length;
}

// adds the data obj to todo_data and calls render_todo function
function addtask() {
  let newobj = {
    obj_title: title.value,
    obj_caption: caption.value,
  };

  todo_data.push(newobj);

  render_todo(todo_data);
}

// event listners

showbtn.addEventListener("click", (e) => {
  overlay.style.visibility = `visible`;
});

// this calls addtasks each time we hits add task button in overlay

overlay.addEventListener("click", (e) => {
  if (e.target.tagName == "BUTTON") {
    if (title.value != "" && caption.value != "") {
      addtask();
      title.value = "";
      caption.value = "";
      overlay.style.visibility = `hidden`;
    } else {
      title.value = "";
      caption.value = "";
      overlay.style.visibility = "hidden";
      console.warn(`can't be added`);
    }
  } else if (e.target.classList == "overlay") {
    overlay.style.visibility = "hidden";
  }
});

function addlistner() {
  todo_tasks.forEach((ech) => {
    ech.addEventListener("dragstart", (e) => {
      isdragging = true;
      previousSec.parent = crrSec;
      previousSec.idx = ech.getAttribute("id");
    });

    ech.addEventListener("dragend", (e) => {
      isdragging = false;
      nextSec.parent = crrSec;

      console.log(previousSec);
      console.log(nextSec);

      from({ parent: previousSec.parent, idx: previousSec.idx });
    });
  });

  progress_tasks.forEach((ech) => {
    ech.addEventListener("dragstart", (e) => {
      isdragging = true;
      previousSec.parent = crrSec;
      previousSec.idx = ech.getAttribute("id");
    });

    ech.addEventListener("dragend", (e) => {
      isdragging = false;
      nextSec.parent = crrSec;

      console.log(previousSec);
      console.log(nextSec);

      from({ parent: previousSec.parent, idx: previousSec.idx });
    });
  });

  done_tasks.forEach((ech) => {
    ech.addEventListener("dragstart", (e) => {
      isdragging = true;
      previousSec.parent = crrSec;
      previousSec.idx = ech.getAttribute("id");
    });

    ech.addEventListener("dragend", (e) => {
      isdragging = false;
      nextSec.parent = crrSec;

      console.log(previousSec);
      console.log(nextSec);

      from({ parent: previousSec.parent, idx: previousSec.idx });
    });
  });
}

addlistner();

// manages highlight of the section in which item dragged
majorBoxes.forEach((box) => {
  box.addEventListener("dragover", (e) => {
    box.classList.add("boxes-hover");
  });

  box.addEventListener("dragleave", (e) => {
    box.classList.remove("boxes-hover");
  });
});

// they manages the crr,previousSrc and nextSrc
minorBoxes.forEach((ech) => {
  ech.addEventListener("mouseenter", (e) => {
    crrSec = ech.id;
    // console.log(crrSec);
  });

  ech.addEventListener("dragenter", (e) => {
    crrSec = ech.id;
    // console.log(crrSec)
  });
});

minorBoxes.forEach((ech) => {
  ech.addEventListener("click", (e) => {
    if (e.target.tagName == "BUTTON") {
      console.log("button clicked");
      removeTask(crrSec, e.target.id);
    }
  });
});
