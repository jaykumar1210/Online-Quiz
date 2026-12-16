var questions = [
[ "Which built-in method adds one or more elements to the end of an array and returns the new length of the array?","last()","push()","None Of the above","B"],
[ "Which built-in method returns the characters in a string beginning at the specified location?","substr()","getSubstring()","None Of the above","A"],
[ "Which of the following jQuery method gets the html contents (innerHTML) of the first matched element?"," html( )"," getHtml( )","None of the above","A"],
[ "Which of the following jQuery method get the input value of an element?","getContent()","val( )","getValue( )","B"],
[ "Which built-in method calls a function for each element in the array?","while()","loop()","forEach()","C"],
[" Which of the following jQuery selector selects elements with the given element tag-name?","$('tag-name')","$('#tag-name')","$('.tag-name')","A"],
["Which of the following jQuery method removes an attribute from each of the matched elements?","deleteAttr(name)","removeAttr(name)","removeAttribute(name)","B"],
["Which of the following jQuery method adds the previous selection to the current selection?","add( selector )","andSelf( )","append(selector)","B"],
["Which of the following jQuery selector selects all elements available in a DOM?","$('*')","$('?')"," $('#')","A"],
["Which of the following jQuery method sets the width property of an element?","setCSSWidth( value )","setWidth( value)","width( value )","C"],
["Which of the following type of variable takes precedence over other if names are same?","global variable","local variable","Both of the above","B"],
[" Which of the following jQuery method reduce the set of matched elements to a single element?","isEqual( index )","eq( index )","checkEqual( selector )","B"],
["Which of the following jQuery method setups global settings for AJAX requests?","jQuery.ajax( options )","jQuery.ajaxSetup( options )", "serialize( )","B"],
[ "How can you get the total number of arguments passed to a function?","Using args.length property","Using arguments.length property","Both of the above","B"],
["Which of the following jQuery method sets attributes of an element?","attr(name, value)","setAttr(name, value)","setAttributes(name, value)","A"],
["Which of the following jQuery method gets the current offset of the first matched element, in pixels, relative to the document?"," offset( )","offsetParent( )", "position( )","A"],
[" Which built-in method returns the character at the specified index?","characterAt()","getCharAt()","charAt()","C"],
[" Which of the following jQuery method stops the bubbling of an event to parent elements?","preventDefault( )","stopImmediatePropagation( )","stopPropagation( )","C"],
[" Which of the following jQuery method can be used to attach a function to be executed when all AJAX requests have ended?","ajaxStart( callback )","ajaxComplete( callback )","ajaxStop(callback)","C"],
[" Which of the following jQuery method checks if event.stopImmediatePropagation() was ever called on this event object?","isDefaultPrevented( )","isPropagationStopped( )","isImmediatePropagationStopped( )","C"],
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
