function addQuestion(no, question, o1, o2, o3, o4) {
  var html = "<section class='q'>";
  html = html + "<h3>Q" + no + ". " + question + "</h3>";
  html = html + "<label class='opt'><input type='radio' name='q" + no + "' value='1'><div>" + o1 + "</div></label>";
  html = html + "<label class='opt'><input type='radio' name='q" + no + "' value='2'><div>" + o2 + "</div></label>";
  html = html + "<label class='opt'><input type='radio' name='q" + no + "' value='3'><div>" + o3 + "</div></label>";
  html = html + "<label class='opt'><input type='radio' name='q" + no + "' value='4'><div>" + o4 + "</div></label>";
  html = html + "</section>";

  var quiz = document.getElementById("quiz");
  quiz.innerHTML = quiz.innerHTML + html;
}


addQuestion(1, "Which HTML tag links an external CSS file?", "&lt;style&gt;", "&lt;link&gt;", "&lt;script&gt;", "&lt;css&gt;");
addQuestion(2, "Which CSS property changes text colour?", "font-color", "text-style", "color", "background");
addQuestion(3, "Which keyword declares a block-scoped variable in JS?", "var", "let", "int", "define");
addQuestion(4, "What does DOM stand for?", "Data Object Model", "Document Object Model", "Digital Order Mapping", "Document Oriented Method");
addQuestion(5, "Which method adds an element at the end of an array?", "push()", "pop()", "shift()", "append()");

function submitQuiz() {
  var a1 = document.querySelector("input[name='q1']:checked");
  var a2 = document.querySelector("input[name='q2']:checked");
  var a3 = document.querySelector("input[name='q3']:checked");
  var a4 = document.querySelector("input[name='q4']:checked");
  var a5 = document.querySelector("input[name='q5']:checked");

 
  if (a1 == null || a2 == null || a3 == null || a4 == null || a5 == null) {
    alert("Please answer all questions");
    return;
  }

  var score = 0;
  if (a1.value == 2) { score = score + 1; }
  if (a2.value == 3) { score = score + 1; }
  if (a3.value == 2) { score = score + 1; }
  if (a4.value == 2) { score = score + 1; }
  if (a5.value == 1) { score = score + 1; }

  document.getElementById("result").style.display = "block";
  document.getElementById("result").innerHTML = "<h2>Your Score: " + score + " / 5</h2>";
}


function restartQuiz() {
  location.reload();
}