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
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then((users) => {
    console.log(users);
});
async function foo() {
    const users = await fetch('https://jsonplaceholder.typicode.com/users')
        .then((response) => response.json());
    return users;
}
console.log(foo().then(user => console.log(user)));
let s = 'i have my own type';
let x = true;
let f = false;
let users2 = [
    { name: 'kjkj', age: 45, status: true },
    { name: 'kjkj', age: 45, status: true },
    { name: 'kjkj', age: 45, status: true },
    { name: 'kjkj', age: 45, status: true },
];
//=======================================classes=======================================//
class User2 {
    constructor(name, age, status) {
        this.name = name;
        this.age = age;
        this.status = status;
    }
    greeting() {
        console.log('Hello!');
    }
}
//-----------private -------------------//
class User3 {
    // private name:string;
    // private age:number;
    // private status:boolean;
    constructor(_name, _age, _status) {
        this._name = _name;
        this._age = _age;
        this._status = _status;
        this._name = _name;
        this._age = _age;
        this._status = _status;
    }
    greeting() {
        console.log('Hello!');
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        this._age = value;
    }
    get status() {
        return this._status;
    }
    set status(value) {
        this._status = value;
    }
}
let user = new User3('ben', 12, true); // but we can use only 'public' not 'private' directly so we need to use 'getter&setter'
user.name = 'bobby';
class User4 extends User3 {
    constructor(name, age, status, id) {
        super(name, age, status);
        this.id = id;
    }
}
