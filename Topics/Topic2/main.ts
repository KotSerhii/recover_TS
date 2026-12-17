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



//====================================type=============================================//

type MyString = string;  // pseudonym
let s:MyString='i have my own type';

type PrimitiveType=string|number|boolean;
let x:PrimitiveType=true;

type Falsy=0|false|''|undefined|null
let f :Falsy=false;

//==================================type model========================================//

type UserType2={
    name:string;
    age:number;
    status:boolean;
}

type UserTypeMode=UserType2 & {id:number};  // we can add and modify exist type (intersection)

let users2:UserType2[]=[
    {name:'kjkj',age:45,status:true},
    {name:'kjkj',age:45,status:true},
    {name:'kjkj',age:45,status:true},
    {name:'kjkj',age:45,status:true},

]

//====================================interface========================================//

interface IUser {
    name:string;
    age:number;
    status:boolean;
}
interface IUser2 extends IUser{             // modify models by 'extends' in interface (priority)
    id:number;
}
interface IUser{                            // also add characteristic to exist interface
    surname:string;
}

//=======================================classes=======================================//

class User2{                                    // initialization is strictly necessary
    name:string;
    age:number;
    status:boolean;

    constructor(name: string, age: number, status: boolean) {
        this.name = name;
        this.age = age;
        this.status = status;
    }

    greeting(){
        console.log('Hello!');
    }
}

//-----------private -------------------//
class User3{
    // private name:string;
    // private age:number;
    // private status:boolean;

    constructor(private _name: string, private _age: number, private _status: boolean) {      // shorthand construction
        this._name = _name;
        this._age = _age;
        this._status = _status;
    }

    greeting(){
        console.log('Hello!');
    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
    }

    get age(): number {
        return this._age;
    }

    set age(value: number) {
        this._age = value;
    }

    get status(): boolean {
        return this._status;
    }

    set status(value: boolean) {
        this._status = value;
    }
}

let user = new User3('ben',12,true); // but we can use only 'public' not 'private' directly so we need to use 'getter&setter'
user.name='bobby';

class User4 extends User3{                                         // modify is the same with interface
private id:number;

    constructor(name: string, age: number, status: boolean, id: number) {
        super(name, age, status);
        this.id = id;
    }
}