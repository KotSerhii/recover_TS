// за допомогою map перетворити кожен елемент на наступний тип {id,title,monthDuration
//
// Зробити все ВИКЛЮЧНО за допомогою інлайн конструкції
interface CourseType8{
    title:string,
    monthDuration:number,
   }
   interface CourseType81 extends CourseType8{
    id:string;
}


const coursesAndDurationArray8:CourseType8[] = [

    {title: 'JavaScript Complex', monthDuration: 5},

    {title: 'Java Complex', monthDuration: 6},

    {title: 'Python Complex', monthDuration: 6},

    {title: 'QA Complex', monthDuration: 4},

    {title: 'FullStack', monthDuration: 7},

    {title: 'Frontend', monthDuration: 4}

];

//-----crypto.randomUUID() - create unique id for every element-------//
let mapedCourses8 = coursesAndDurationArray8.map<CourseType81>((value:CourseType8) => ({id: crypto.randomUUID(), ...value}));
console.log(mapedCourses);

// #AiN5CoUQ
// Створити функцію, яка робить глибоку копію об'єкта.
// Додати перевірки на undefined, null, NaN.
// Подумати і реалізувати логіку, в якій кінцевий об'єкт буде мати функції, які в нього були до цього моменту.


    type AnyFunction = (this:unknown, ...args:unknown[])=>unknown;

const deepCopyFunc = function <T extends object>(obj:T):T {
        if (obj !== null && typeof obj === 'object') {                     //
            let copyWithoutFunction:T = JSON.parse(JSON.stringify(obj));
            const copyFunctions:Record<string,AnyFunction> = {};

            for (const [key, value] of Object.entries(obj)) {
                if (typeof value === 'function') {
                    (copyFunctions)[key] = function (this:unknown,...args:unknown[]) {
                        return value.apply(this, args)
                    };
                }

            }
            return {...copyWithoutFunction, ...copyFunctions};
        } else {
            throw new Error(`The ${obj} is not an object`)
        }
    }

    let test = {

    name: 'vasya', age:21
,

    skills: ['volya', 'kolya']

,

func() {
    console.log('Hi Jorge')
},

func2() {
    function func3() {
        console.log('deep')
    }
}
};

    let test2 = deepCopyFunc(test);

    type AnyFunctionType =(this:unknown, ...args:unknown[])=>unknown; //Щоб рекурсивне клонування працювало без жодного any і зберігало точний тип для будь-яких вкладених об'єктів, масивів і функцій, використовують дженерик <T>(target: T): T у парі зі словником Record<string, unknown>:

    function deepCopyRecurs<T>(object:T):T {

        if (typeof object === 'function') {
            return function (this:unknown,...args:unknown[]):unknown {
                return (object as AnyFunction).call(this, ...args);
            } as unknown as T;
        }
        if (typeof object !== 'object' || object === null) {
            return object;
        }

        if(Array.isArray(object)){
            return object.map((item:unknown)=>deepCopyRecurs(item)) as unknown as T;
        }
        const clone: Record<string, unknown>={} ;

        for (const [key, value] of Object.entries(object)) {
            clone[key] = deepCopyRecurs(value);
        }

        return clone as unknown as T;
    }
let test3 = deepCopyRecurs(test);
    console.log(test3);
    console.log(test3.func2 === test.func2);