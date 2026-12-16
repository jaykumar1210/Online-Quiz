var questions = [
[ "What is the size of byte variable?","8 bit","16 bit","32 bit","64 bit","A"],
[ "Which of the following is false about String?","String is immutable"," String can be created using new operator"," String is a primary data type","C"],
[ "When static binding occurs?","Static binding occurs during Compile time","Static binding occurs during load time","Static binding occurs during runtime","A"],
[ "Dynamic binding uses which information for binding?","type","object","Both of the above","B"],
[" What is correct syntax for main method of a java class?","public static int main(String[] args)","public int main(String[] args)","public static void main(String[] args)","C"],
[" What is the default value of float variable?","0.0d","0.0f","0","B"],
[" What kind of variables a class can consist of?","class variables, instance variables","class variables, local variables, instance variables","class variables","B"],
["Which of the following is Faster, StringBuilder or StringBuffer?","StringBuilder","StringBuffer","none of the above","A"],
["What of the following is the default value of a local variable?","Not Assigned","null","0","A"],
["In which case, a program is expected to recover?","If an error occurs","If an exception occurs","Both of the above","B"],
["Which method must be implemented by all threads?","wait()","start()","run()","C"],
["What is an applet?","An applet is a Java program that runs in a Web browser","Applet is a tool","Applet is a standalone java program","A"],
["What happens when thread's sleep() method is called?","Thread returns to the ready state","Thread enters the timed waiting state","Thread starts running","B"],
["Method Overriding is an example of","Static Binding","Dynamic Binding","None of the above","B"],
["What is the default value of Boolean variable?","true","false","not defined","B"],
["What is an Interface?","An interface is a collection of abstract methods","Interface is an abstract class","Interface is an concrete class","A"],
["What is the default value of char variable?","\u0000","0","null","A"],
["Which arithmetic operations can result in the throwing of an ArithmeticException?","/ , %"," * , +"," >>, <<","A"],
["Which of these keywords is used to define packages in Java?","pkg","Pkg","package","C"],
["Which of the following package stores all the standard java classes?","lang","java","util","B"]
];

// Shuffle once and take ten distinct questions.
var order = questions.map(function (_, index) { return index; });
for (var i = order.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = order[i]; order[i] = order[j]; order[j] = temp;
}
var total = Math.min(10, order.length);
var numq = 0, correct = 0;
function renderQuestion() {
    var test = document.getElementById("test");
    var status = document.getElementById("test_status");
    test.textContent = "";
    if (numq >= total) {
        var heading = document.createElement("h2");
        heading.textContent = "Your score is " + correct + " out of " + total;
        test.appendChild(heading);
        status.textContent = correct / total >= 0.8 ? "You passed the test!" : "You did not pass. Please try again.";
        return;
    }
    status.textContent = "Question " + (numq + 1) + " of " + total;
    var q = questions[order[numq]];
    var title = document.createElement("h3");
    title.textContent = q[0];
    test.appendChild(title);
    for (var i = 1; i <= 3; i++) {
        var label = document.createElement("label");
        var input = document.createElement("input");
        input.type = "radio"; input.name = "choices"; input.value = String.fromCharCode(64 + i);
        label.appendChild(input); label.appendChild(document.createTextNode(" " + q[i]));
        test.appendChild(label); test.appendChild(document.createElement("br"));
    }
    var button = document.createElement("button");
    button.type = "button"; button.className = "buttom"; button.textContent = "Submit Answer";
    button.addEventListener("click", checkAnswer); test.appendChild(button);
}
function checkAnswer() {
    if (numq >= total) return;
    var choice = document.querySelector('input[name="choices"]:checked');
    if (!choice) { alert("Please select an answer."); return; }
    if (choice.value === questions[order[numq]][4]) correct++;
    numq++;
    renderQuestion();
}
window.addEventListener("load", renderQuestion, false);
