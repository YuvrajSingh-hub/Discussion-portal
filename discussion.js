// Inject responsive CSS
const styleTag = document.createElement("style");
styleTag.innerHTML = `
  body {
    margin: 0;
    padding: 0;
    font-family: Verdana, sans-serif;
    box-sizing: border-box;
  }

  @media (max-width: 768px) {
    #leftDiv, #rightdiv {
      width: 100% !important;
      max-width: 100% !important;
    }

    #question-form, #response-form {
      width: 100% !important;
      padding: 10px;
    }

    input, textarea, #text, #que, #name, #comment {
      width: 90% !important;
      margin-left: 5% !important;
      box-sizing: border-box;
    }

    #lowerdiv button {
      width: 90% !important;
    }

    h2 {
      font-size: 1.2rem;
    }

    #welcome, #content {
      margin-left: 20px !important;
    }

    button {
      margin-left: 10px !important;
      margin-right: 10px !important;
    }

    #nomatch {
      text-align: center;
      font-size: 1.2rem;
    }
  }

  @media (max-width: 480px) {
    #leftDiv, #rightdiv {
      flex-direction: column;
      width: 100% !important;
    }

    input, textarea {
      font-size: 1rem;
    }
  }
`;
document.head.appendChild(styleTag);

// Your original JS logic with layout updates

let subject;
let question;
let deleteS;
let deleteQ;
let addresponse;

let myQuestions = [];
let task = localStorage.getItem("myQue");
if (task != null) {
  myQuestions = JSON.parse(task);
}

let myResponses = [];
let resp = localStorage.getItem("myresponses");
if (resp != null) {
  myResponses = JSON.parse(resp);
}

function createNoMatchDiv(leftdiv) {
  let noMatchDiv = document.createElement("div");
  noMatchDiv.innerHTML = `<h3>NO MATCH FOUND</h3>`;
  noMatchDiv.id = "nomatch";
  noMatchDiv.style.display = "none";
  leftdiv.appendChild(noMatchDiv);
}

function createMainDiv() {
  let div = document.createElement("div");
  div.style.width = "90%";
  div.style.maxWidth = "850px";
  div.style.margin = "0 auto";
  div.style.marginTop = "40px";
  div.style.backgroundColor = "white";
  div.style.border = "2px solid black";
  div.style.boxShadow = "0 0 10px rgba(0,0,0,0.1)";
  document.body.appendChild(div);
  createTitle(div);
  createLowerBox(div);
}
createMainDiv();

function createTitle(div) {
  let title = document.createElement("div");
  title.style.width = "95.25%";
  title.style.height = "60px";
  title.style.backgroundColor = "rgba(225, 123, 21, 1)";
  title.innerText = "Discussion Portal";
  title.style.color = "white";
  title.style.fontFamily = "verdana";
  title.style.padding = "15px 20px";
  title.style.fontSize = "30px";
  div.appendChild(title);
}

function createLowerBox(div) {
  let lowerBox = document.createElement("div");
  lowerBox.style.display = "flex";
  lowerBox.style.flexWrap = "wrap";
  lowerBox.style.width = "100%";
  div.appendChild(lowerBox);
  createLeftDiv(lowerBox);
  createRightDiv(lowerBox);
}

function createLeftDiv(lowerBox) {
  let leftdiv = document.createElement("div");
  leftdiv.style.width = "100%";
  leftdiv.style.maxWidth = "350px";
  leftdiv.id = "leftDiv";
  lowerBox.appendChild(leftdiv);
  createNoMatchDiv(leftdiv);
  createUpperDiv(leftdiv);
  createLowerDiv(leftdiv);
}

function createRightDiv(lowerBox) {
  let rightdiv = document.createElement("div");
  rightdiv.style.width = "100%";
  rightdiv.style.maxWidth = "500px";
  rightdiv.id = "rightdiv";
  lowerBox.appendChild(rightdiv);
  createQuestionForm(rightdiv);
}

function createUpperDiv(leftdiv) {
  let upperdiv = document.createElement("div");
  upperdiv.style.backgroundColor = "white";
  upperdiv.style.height = "60px";
  upperdiv.style.width = "100%";
  leftdiv.appendChild(upperdiv);
  createNewQuestionButton(upperdiv);
  createSearchBar(upperdiv);
}

function createLowerDiv(leftdiv) {
  let lowerdiv = document.createElement("div");
  lowerdiv.style.width = "100%";
  lowerdiv.id = "lowerdiv";
  leftdiv.appendChild(lowerdiv);
}

function createQuestionForm(rightdiv) {
  let formDiv = document.createElement("div");
  formDiv.style.width = "100%";
  formDiv.id = "question-form";
  rightdiv.appendChild(formDiv);
  content1(formDiv);
  content2(formDiv);
  createTextBox(formDiv);
  createQueBox(formDiv);
  createSubmit(formDiv);
}

function createNewQuestionButton(upperdiv) {
  let newque = document.createElement("button");
  newque.innerText = "Next Question Form";
  newque.style.height = "30px";
  newque.style.backgroundColor = "rgba(28, 28, 30, 1)";
  newque.style.color = "white";
  newque.style.border = "2px solid rgba(0, 2, 20, 1)";
  newque.style.borderRadius = "3px";
  newque.style.margin = "15px 10px";
  newque.onclick = () => {
    document.getElementById("rightdiv").innerHTML = "";
    createQuestionForm(rightdiv);
    document.getElementById("question-form").style.display = "block";
  };
  upperdiv.appendChild(newque);
}

function createSearchBar(upperdiv) {
  let search = document.createElement("input");
  search.placeholder = "Search questions...";
  search.style.height = "30px";
  search.style.marginTop = "15px";
  search.addEventListener("input", function () {
    let searchValue = search.value.toLowerCase();
    let found = false;
    let lowerdiv = document.getElementById("lowerdiv");
    for (i = 0; i < lowerdiv.childNodes.length; i++) {
      let toBeSearched = lowerdiv.childNodes[i];
      let sub = (toBeSearched.getAttribute("data-subject") || "").toLowerCase();
      let que = (toBeSearched.getAttribute("data-question") || "").toLowerCase();
      if (sub.includes(searchValue) || que.includes(searchValue)) {
        toBeSearched.style.display = "block";
        found = true;
      } else {
        toBeSearched.style.display = "none";
      }
    }
    document.getElementById("nomatch").style.display = (!searchValue || found) ? "none" : "block";
  });
  upperdiv.appendChild(search);
}

function content1(formDiv) {
  let c1 = document.createElement("h2");
  c1.innerText = "Welcome To Discussion Portal!";
  c1.style.marginLeft = "40px";
  c1.id = "welcome";
  formDiv.appendChild(c1);
}

function content2(formDiv) {
  let c2 = document.createElement("div");
  c2.innerText = "Enter a subject and questions to get started";
  c2.style.marginLeft = "40px";
  c2.id = "content";
  formDiv.appendChild(c2);
}

function createTextBox(formDiv) {
  let text = document.createElement("input");
  text.placeholder = "Subject";
  text.style.marginLeft = "40px";
  text.style.marginTop = "20px";
  text.id = "text";
  formDiv.appendChild(text);
}

function createQueBox(formDiv) {
  let que = document.createElement("input");
  que.type = "textarea";
  que.placeholder = "Question";
  que.style.marginTop = "10px";
  que.style.marginLeft = "40px";
  que.id = "que";
  formDiv.appendChild(que);
}

function createSubmit(formDiv) {
  let submit = document.createElement("button");
  submit.innerText = "submit";
  submit.style.backgroundColor = "rgba(52, 53, 59, 1)";
  submit.style.color = "white";
  submit.style.border = "2px solid rgba(19, 19, 21, 1)";
  submit.style.marginTop = "20px";
  submit.style.marginLeft = "40px";
  submit.style.height = "30px";
  submit.style.borderRadius = "5px";
  submit.id = "submit";
  submit.onclick = () => {
    subject = document.getElementById("text").value;
    question = document.getElementById("que").value;
    let date = new Date();
    let id = Date.now();
    let time = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    if (!subject && !question) return alert("Please fill subject and question");
    if (!subject) return alert("Please fill subject");
    if (!question) return alert("Please fill question");
    document.getElementById("question-form").style.display = "none";
    let addQue = createNewQuestions(subject, question, id, time);
    document.getElementById("lowerdiv").appendChild(addQue);
    saveToStorage(subject, question, id, time);
  };
  formDiv.appendChild(submit);
}

function createNewQuestions(subject, question, id, time) {
  let quediv = document.createElement("button");
  quediv.style.width = "100%";
  quediv.style.border = "1px solid #ccc";
  quediv.style.padding = "10px";
  quediv.style.textAlign = "left";
  quediv.setAttribute("data-id", id);
  quediv.setAttribute("data-subject", subject);
  quediv.setAttribute("data-question", question);
  quediv.innerHTML = `<strong>${subject}</strong><br>${question}<br><span style="float:right;">${time}</span>`;
  quediv.onclick = () => {
    document.getElementById("rightdiv").innerHTML = "";
    createResponseForm(subject, question, id);
    myResponses.forEach(r => {
      if (r.questionId === id) {
        addNewResponse(addresponse, r.newName, r.newComment, id, r.time);
      }
    });
    document.getElementById("question-form").style.display = "none";
  };
  return quediv;
}

// The rest of your functions remain the same, no layout update needed
// These include: saveToStorage, makeque, resolve, removeFromStorage, makeres, makeAdd,
// createNameBox, createCommentBox, createResponseSubmitButton, saveResponses, addNewResponse

// Load saved questions
for (let i = 0; i < myQuestions.length; i++) {
  let q = myQuestions[i];
  let addQ = createNewQuestions(q.subject, q.question, q.id, q.time);
  document.getElementById("lowerdiv").appendChild(addQ);
}
