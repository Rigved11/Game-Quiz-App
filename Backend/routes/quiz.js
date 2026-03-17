const express = require("express");
const router = express.Router();

router.get("/questions", (req, res) => {

const questions = [

{
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Tool Machine Language",
"Hyperlinks Text Mark Language",
"Hyper Tool Multi Language"
],
answer: "Hyper Text Markup Language"
},

{
question: "Which language is used for styling websites?",
options: [
"HTML",
"CSS",
"Python",
"Java"
],
answer: "CSS"
},

{
question: "Which company created JavaScript?",
options: [
"Microsoft",
"Netscape",
"Google",
"IBM"
],
answer: "Netscape"
},

{
question: "Which of these is a JavaScript framework?",
options: [
"React",
"Django",
"Flask",
"Laravel"
],
answer: "React"
},

{
question: "Which HTML tag is used to run JavaScript?",
options: [
"<script>",
"<js>",
"<javascript>",
"<code>"
],
answer: "<script>"
}

];

res.json(questions);

});

module.exports = router;