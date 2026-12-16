"use strict";
const elementsByClassNameTarget = document.getElementsByClassName('target');
console.log(elementsByClassNameTarget);
const elementsByTagNameDiv = document.getElementsByTagName('div');
const forms = document.forms;
const f1 = forms[0];
console.log(f1.username);
const f1Element = f1['username'];
console.log(f1Element);
function appender(tag) {
    document.createElement(tag);
}
async function foo() {
    const users = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => response.json());
    return users;
}
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then((users) => {
    console.log(users);
});
console.log(foo().then(user => console.log(user)));
