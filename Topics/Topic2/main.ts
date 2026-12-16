const elementsByClassNameTarget:HTMLCollectionOf<Element> = document.getElementsByClassName('target');
console.log(elementsByClassNameTarget);

const elementsByTagNameDiv:HTMLCollectionOf<HTMLDivElement> = document.getElementsByTagName('div');

const forms:HTMLCollectionOf<HTMLFormElement> = document.forms;

const f1:HTMLFormElement = forms[0];

console.log(f1.username);

const f1Element:HTMLInputElement = f1['username'];

console.log(f1Element);

function appender (tag:keyof  HTMLElementTagNameMap){
    document.createElement(tag);
}


//===========================async=============================================//

interface IUser{
    name:string,
    id:number
}


fetch('https://jsonplaceholder.typicode.com/users')
    .then(response=>response.json())
    .then((users:IUser[])=>{
        console.log(users);
    })


async function foo():Promise<IUser[]> {
     const users:IUser[] = await fetch('https://jsonplaceholder.typicode.com/users')
    .then((response:Response)=>response.json())

  return users;
    }

console.log(foo().then(user=> console.log(user)));