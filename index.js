var express = require("express");
var bodyParser = require("body-parser");
var app = express();

app.use(express.static("public")); // Доступ до CSS [cite: 1945-1946]
app.use(bodyParser.urlencoded({ extended: true })); // Обробка даних форм [cite: 1607-1608]
app.set("view engine", "ejs"); // Підключення шаблонізатора [cite: 1570-1571]

// Початкові масиви [cite: 1772-1775]
var task = ["Опанувати JavaScript", "Опанувати Node.js"];
var complete = ["Опанувати HTML та CSS"];

// Головна сторінка [cite: 1805-1808]
app.get("/", function (req, res) {
    res.render("index", { task: task, complete: complete });
});

// Додавання нового завдання [cite: 1778-1784]
app.post("/addnewtask", function (req, res) {
    var newTask = req.body.newtask;
    if (newTask) task.push(newTask);
    res.redirect("/");
});

// Переміщення у виконані [cite: 1787-1804]
app.post("/movetocompletetask", function (req, res) {
    var completeTask = req.body.check;
    if (typeof completeTask === "string") {
        complete.push(completeTask);
        task.splice(task.indexOf(completeTask), 1);
    } else if (typeof completeTask === "object") {
        for (var i = 0; i < completeTask.length; i++) {
            complete.push(completeTask[i]);
            task.splice(task.indexOf(completeTask[i]), 1);
        }
    }
    res.redirect("/");
});

app.listen(3000, function () {
    console.log("Сервер працює на порту 3000!");
});