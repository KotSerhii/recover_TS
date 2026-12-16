"use strict";
const coursesAndDurationArray8 = [
    { title: 'JavaScript Complex', monthDuration: 5 },
    { title: 'Java Complex', monthDuration: 6 },
    { title: 'Python Complex', monthDuration: 6 },
    { title: 'QA Complex', monthDuration: 4 },
    { title: 'FullStack', monthDuration: 7 },
    { title: 'Frontend', monthDuration: 4 }
];
//-----crypto.randomUUID() - create unique id for every element-------//
let mapedCourses8 = coursesAndDurationArray8.map((value) => ({ id: crypto.randomUUID(), ...value }));
console.log(mapedCourses);
const deepCopyFunc = function (obj) {
    if (obj !== null && typeof obj === 'object') { //
        let copyWithoutFunction = JSON.parse(JSON.stringify(obj));
        const copyFunctions = {};
        for (const [key, value] of Object.entries(obj)) {
            if (typeof value === 'function') {
                (copyFunctions)[key] = function (...args) {
                    return value.apply(this, args);
                };
            }
        }
        return { ...copyWithoutFunction, ...copyFunctions };
    }
    else {
        throw new Error(`The ${obj} is not an object`);
    }
};
let test = {
    name: 'vasya', age: 21,
    skills: ['volya', 'kolya'],
    func() {
        console.log('Hi Jorge');
    },
    func2() {
        function func3() {
            console.log('deep');
        }
    }
};
let test2 = deepCopyFunc(test);
function deepCopyRecurs(object) {
    if (typeof object === 'function') {
        return function (...args) {
            return object.call(this, ...args);
        };
    }
    if (typeof object !== 'object' || object === null) {
        return object;
    }
    if (Array.isArray(object)) {
        return object.map((item) => deepCopyRecurs(item));
    }
    const clone = {};
    for (const [key, value] of Object.entries(object)) {
        clone[key] = deepCopyRecurs(value);
    }
    return clone;
}
let test3 = deepCopyRecurs(test);
console.log(test3);
console.log(test3.func2 === test.func2);
