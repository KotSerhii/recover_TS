// #8Nmt60ZT
//
// – створити блок,
// – додати йому класи wrap, collapse, alpha, beta
// – додати стилі (довільні значення) : колір фону, колір тексту, розмір тексту
// – додати цей блок в body.
// – клонувати його повністю, та додати клон в body.
// //
    let htmlDivElement:HTMLDivElement = document.createElement('div');
    htmlDivElement.classList.add('wrap', 'collapse', 'alpha', 'beta');
    htmlDivElement.style.color = 'red';
    htmlDivElement.style.backgroundColor = 'grey';
    htmlDivElement.style.fontSize = '40px';
    htmlDivElement.innerText = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit.'
    document.body.appendChild(htmlDivElement);
    let cloneNode:Node = htmlDivElement.cloneNode(true); // if '()' cloneNode copy only shallow, if we need all content                                                              with children '(true)'
    document.body.appendChild(cloneNode);
// //
//
//
//
//     #OPLI89c9G
//
// – Є масив:
// //
    const ran:string[] = ['Main', 'Products', 'About us', 'Contacts'];
//
//     Зробити ul в середині якої будуть лежати елементи масиву (кожен в своєму li)
//
    let ul:HTMLUListElement = document.createElement('ul');
    for (const ilElement of ran) {
        let li:HTMLLIElement = document.createElement('li');
        li.innerText = ilElement;
        ul.appendChild(li);
    }
    document.body.appendChild(ul);


//
//
//
//
//     #jeBqHV525U5
//
// – Є масив
//
type CourseAndDurationType={
    title:string;
    monthDuration:number
}

    let coursesAndDurationArray9:CourseAndDurationType[] = [

        {title: 'JavaScript Complex', monthDuration: 5},

        {title: 'Java Complex', monthDuration: 6},

        {title: 'Python Complex', monthDuration: 6},

        {title: 'QA Complex', monthDuration: 4},

        {title: 'FullStack', monthDuration: 7},

        {title: 'Frontend', monthDuration: 4}

    ];
// //
// //     Для кожного елементу масиву зробити блок, в якому вивести інформацію про title та monthDuration
// //
// //     Завдання робити через цикли.
    let div:HTMLDivElement = document.createElement('div');
    div.className='list';
    let ulList:HTMLUListElement = document.createElement('ul');
    div.appendChild(ulList);
    for (const liElement of coursesAndDurationArray9) {
        let li:HTMLLIElement = document.createElement('li');
        li.innerText = `${liElement['title']}, ${liElement.monthDuration} months duration`
        ulList.appendChild(li);
    }
    document.body.appendChild(div);

// =========================
//
//     #Kx1xgoKy8
//
// – Є масив
//
interface ICourse{
    title:string;
    monthDuration:number
}

let coursesAndDurationArray91:ICourse[] = [

    {title: 'JavaScript Complex', monthDuration: 5},

    {title: 'Java Complex', monthDuration: 6},

    {title: 'Python Complex', monthDuration: 6},

    {title: 'QA Complex', monthDuration: 4},

    {title: 'FullStack', monthDuration: 7},

    {title: 'Frontend', monthDuration: 4}

];
//
//
//
//     За допомоги скріпта для кожного елементу масиву зробити <div class=’item’> ,  в якому буде <h1 class=’heading’>  з title  елементу, та <p class=’description’> з monthDuration елементу.
//
//     Завдання робити через цикли.

for (const course of coursesAndDurationArray91) {
    let div:HTMLDivElement = document.createElement('div');
    let heading:HTMLHeadingElement = document.createElement('h1');
    let description:HTMLParagraphElement = document.createElement('p');
    div.classList.add('item');
    heading.classList.add('heading');
    description.classList.add('description');
    heading.innerText = course.title;
    description.innerText = course.monthDuration.toString();
    div.append(heading, description);
    document.body.appendChild(div);
}


// - Є масив coursesArray котрий лежить в arrays.js (на цей момент ви вже знаєте де він знаходиться)
// Створити для кожного елементу масиву свій блок, блок розділити блоками, в яких будуть зберігатись значення окремих властивостей, для властивості modules зробити список з елементами

type CoursesArrayType = {
    title: string;
    monthDuration: number;
    hourDuration: number;
    modules: string[];
}

let coursesArray91:CoursesArrayType[] = [
    {
        title: 'JavaScript Complex',
        monthDuration: 5,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'node.js']
    },
    {
        title: 'Java Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css', 'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'git',
            'java core',
            'java advanced']
    },
    {
        title: 'Python Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'python core',
            'python advanced']
    },
    {
        title: 'QA Complex',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'git', 'QA/QC']
    },
    {
        title: 'FullStack',
        monthDuration: 7,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'react',
            'angular',
            'aws',
            'docker',
            'git',
            'node.js',
            'python',
            'java']
    },
    {
        title: 'Frontend',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'sass']
    }
];

for (const course of coursesArray91) {
    const div:HTMLDivElement=document.createElement('div');
    div.classList.add('course');
    const h2:HTMLHeadingElement = document.createElement('h2');
    h2.innerText = course.title;
    const months:HTMLParagraphElement = document.createElement('p');
    months.classList.add('duration');
    months.innerText=`Months: ${course.monthDuration}`;
    const hours:HTMLParagraphElement = document.createElement('p')
    hours.classList.add('duration');
    hours.innerText=`Hours: ${course.hourDuration}`;
    const modules:HTMLUListElement=document.createElement('ul');
    for (const item of course.modules) {
        const module:HTMLLIElement=document.createElement('li');
        module.innerText=item;
        modules.appendChild(module);
    }

    div.append(h2,months,hours,modules);
    document.body.appendChild(div);



}
