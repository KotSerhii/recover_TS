// //----------------------simple model-----------------------------------//
// let coursesAndDurationArray:{title: string;monthDuration: number;}[] = [
//     {title: 'JavaScript Complex', monthDuration: 5},
//     {title: 'Java Complex', monthDuration: 6},
//     {title: 'Python Complex', monthDuration: 6},
//     {title: 'QA Complex', monthDuration: 4},
//     {title: 'FullStack', monthDuration: 7},
//     {title: 'Frontend', monthDuration: 4}
// ];

//-----------------------type method-------------------------------------//

type CoursesType = {
    title: string;
    monthDuration: number;
    greeting: (str: string) => string;
}

let coursesAndDurationArray: CoursesType[] = [
    {
        title: 'JavaScript Complex', monthDuration: 5, greeting: (str) => {
            return 'hello'
        }
    },
    {
        title: 'Java Complex', monthDuration: 6, greeting: (str) => {
            return 'hello1'
        }
    },

];

//----------------------interface----------------------------------------------//

interface ICourses {
    title: string;
    monthDuration: number;
    greeting: (str: string) => string;
}

let coursesArray: ICourses[] = [
    {
        title: 'JavaScript Complex', monthDuration: 5, greeting: (str) => {
            return 'hello'
        }
    },
    {
        title: 'Java Complex', monthDuration: 6, greeting: (str) => {
            return 'hello1'
        }
    },

];

//----------------------class----------------------------------------------//

class Courses {
    constructor(title: string, monthDuration: number) {
        this.title = title;
        this.monthDuration = monthDuration;
    }

    title: string;
    monthDuration: number;
}

let course = new Courses('mod', 8);

let coursesArr: Courses[] = [
    {title: 'JavaScript Complex', monthDuration: 5},
    {title: 'Java Complex', monthDuration: 6},
    new Courses('Tobi', 6),
];
console.log(coursesArr);