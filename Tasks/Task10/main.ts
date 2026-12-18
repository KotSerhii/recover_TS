{
//     #sH8c4er
//
// – Створити довільний елемент з id = text та створити кнопку.Використовуючи JavaScript, зробіть так, щоб при натисканні на кнопку зникав елемент з id=”text”.
//
    let text = document.getElementById('text') as HTMLParagraphElement;

    //textElement.style.display = 'none' — візуально ховає блок і звільняє місце на сторінці, але сам елемент залишається в DOM-дереві (зручно, якщо його потрібно буде повернути).
    // textElement.hidden = true — вбудована властивість DOM, яка працює аналогічно до display: none, але записується коротше.
    // textElement.remove() — повністю та безповоротно видаляє елемент зі сторінки.

// let hideButton:HTMLButtonElement = document.getElementById('hide') as HTMLButtonElement;
//
// if(hideButton){
//     hideButton.addEventListener("click", ()=>{
//         text.style.display='none';
//         text.hidden=true;
//     })
// }
//
//     //------classList.toggle()--------//
    let hideButton = document.getElementById('hide') as HTMLButtonElement;

    hideButton.addEventListener("click", () => {
        let isHidden:boolean = text.classList.toggle('is-hidden');
        hideButton.innerText = isHidden ? 'Show' : 'Hide';

    })
// //
// //     #j693ca8
// //
// // – створити інпут, який приймає вік людини, та кнопку, яка підтверджує дію. При натисканні на кнопку зчитати інформацію з інпуту та перевірити вік, чи менше він за 18, та повідомити про це користувача
//
   let divElementForInput:HTMLDivElement = document.createElement('div');
    let inputElement:HTMLInputElement = document.createElement('input');
    inputElement.name = 'age';
    inputElement.type = 'number';
    let confirmBtn:HTMLButtonElement = document.createElement('button');
    confirmBtn.innerText = 'Confirm';
    let errorParagraph:HTMLParagraphElement = document.createElement('p');
    divElementForInput.append(inputElement,confirmBtn,errorParagraph);
    document.body.append(divElementForInput);
    confirmBtn.addEventListener('click',()=>{
    if(inputElement.value===''){
        errorParagraph.innerText = 'Please enter your age!'
    } else if(+inputElement.value<18){
        errorParagraph.innerText='Your age is too young!';
            } else {
        errorParagraph.innerText='';
    }
})
//
//
//
//     #ymAmN2xJ
//
//     Створити форму з трьома полями для name, surname, age та кнопкою. При натисканні на кнопку зчитати дані з полів, та вивести об’єкт в документ. Іншими словами : заповнили форму, натиснули кнопку, під формою з’явився блок з вашим об’єктом
//
    interface ICheckInElements extends HTMLFormControlsCollection{

        name:HTMLInputElement;
        surname:HTMLInputElement;
        age: HTMLInputElement
    }
    interface ICheckInForm extends HTMLFormElement{
        readonly elements:ICheckInElements;
    }
    // Ці два інтерфейси працюють у парі, щоб «навчити» TypeScript бачити конкретні поля саме твоєї HTML-форми, не втрачаючи жодних стандартних властивостей тегу <form>.

    const formCheckIn = document.getElementById("checkIn") as ICheckInForm|null;
    if(formCheckIn) {
        formCheckIn.addEventListener('submit', (event) => {
            event.preventDefault();

            const name:string = formCheckIn.elements.name.value.trim();
            const surname:string = formCheckIn.elements.surname.value.trim();
            const age:number = +formCheckIn.elements.age.value.trim();
            if(!name||!surname||Number.isNaN(age)||age<=0) return;                               // check fil in fields
            const user = {
                name,
                surname,
                age
            }
            const formDiv:HTMLDivElement = document.createElement('div');
            formDiv.innerText = `name: ${user.name}, surname: ${user.surname}, age: ${user.age}`
            document.body.appendChild(formDiv);
            formCheckIn.reset();                                           // clear form after submit
        })
    }

//
//
//
//
// #2VaLt4vDczH
//
//     є сторінка, на якій є блок, в кому знаходиться цифра. Написати код, який при кожному перезавантажені сторінки буде додавати до неї +1
// //
    const countDiv:HTMLDivElement = document.createElement('div');

    let num:number = Number(localStorage.getItem('num')) || 0;
    num += 1;
    countDiv.innerText = String(num);
    localStorage.setItem('num', String(num));
    document.body.appendChild(countDiv);

//
//
//     #LhSfdhM3
//
//     Є сторінка index.html (назва довільна), при відвідуванні якої в локальне сховище, в масив sessionsList зберігається інформація про дату та час відвідування сторінки. Є  сторінка sessionsListPage.html (назва довільна), при відвідуванні якої потрібно відмалювати всю інформацію про відвідування сторінки index.html. Інфу НЕ виводити в консоль, а малювати в DOM
//
//
//
let sessionList:string[] = JSON.parse(localStorage.getItem('sessionList') || '[]');
sessionList.push(new Date().toISOString());
localStorage.setItem('sessionList',JSON.stringify(sessionList));
//toISOString() — це метод об'єкта Date у JavaScript/TypeScript, який перетворює дату й час на рядок єдиного міжнародного стандарту ISO 8601. Саме цей формат під капотом автоматично викликає JSON.stringify(), коли перетворює Date на текст.

//     #Jg0gPO00
//
//     створити конвертор ваги з кг в фунти. дані заповнюються через інпут. При введенні даних обрахунок стається миттєво, без натискань додаткових кнопок
//
//
    const converter:HTMLElement = document.getElementsByName('converter')[0];
    const paragraphForConverter:HTMLParagraphElement = document.createElement('p');
    document.body.appendChild(paragraphForConverter);
    if(converter instanceof HTMLInputElement){
        converter.oninput = function () {
            paragraphForConverter.innerText = Number(converter.value) * 2.2046 + ' ' + 'lb';
        }
    }

//
//     #RbQGnH5DuC
//
//     В localStorage зберігаються масиви. Вам потрібно зробити функцію, які дістає потрібний вам масив з localStorage та додає в нього об’єкт
//
//     сигнатура функції –
//
// addToLocalStorage(arrayName:string,objToAdd:any{}):void
//

    function addToLocalStorage(arrayName:string, objToAdd:object):void {
        const rawData:string|null = localStorage.getItem(arrayName);
        if (!rawData) {
            console.log("This array doesn't exist!")
            return;
        }
            const parseArray:object[] = JSON.parse(rawData);

            if (Array.isArray(parseArray)) {
                parseArray.push(objToAdd);
                localStorage.setItem(arrayName, JSON.stringify(parseArray))
            } else {
            console.log("Stored value is not an Array!");
        }
    }
    localStorage.setItem('boss', JSON.stringify([{name: 'qw', age: 43}]));
    addToLocalStorage('boss', {name: 'new', age: 90});
    addToLocalStorage('aeg', {ta: 65});
    addToLocalStorage('boss', {bv: 'roror'});
    addToLocalStorage('boss',{vn:'rororororororororo'});

    //

//
//
//
//
//     #kUSgFqWY
//
//     Створити 3 інпута та кнопку. Один визначає кількість рядків, другий – кількість ячеєк, третій – вміст ячеєк.
//
//     При натисканні кнопки вся ця інформація зчитується і формується табличка з відповідним вмістом.


    const table:HTMLTableElement = document.createElement('table');
    const tableForm:HTMLFormElement|null = document.forms.namedItem('table');
if(tableForm){
    tableForm.onsubmit = function (event:SubmitEvent) {
        table.innerText = '';
        event.preventDefault();
        const rows:number = +tableForm.rows.value;
        const columns:number = +tableForm.columns.value;
        const innerText:string = tableForm.content.value;
        console.log(rows, columns);
        for (let i = 0; i < rows; i++) {
            const row:HTMLTableRowElement = document.createElement('tr');
            for (let j = 0; j < columns; j++) {
                const column:HTMLTableCellElement = document.createElement('td');
                column.innerText = innerText;
                row.appendChild(column);
            }
            table.appendChild(row);
        }
        tableForm.reset();
    }

    document.body.appendChild(table);
}


// #bq1zkx7WP
//
// *** (подібне вже було, але...будьте уважні в другій частині)
//
//     створити сторінку з довільним блоком, в середині якого є значення "100грн"
//
//     при перезавантаженні сторінки до значення додається по 10грн, але !!! зміна ціни відбувається тільки на перезавантаження, які відбулись пізніше ніж 10 секунд після попереднього.
//
//     При перезавантаженні, яке відбулось раніше ніж минуло 10 секунд, нічого не відбувається
//
    let blockElement:HTMLDivElement = document.createElement('div');
    let uahElement:number = Number(localStorage.getItem('item')) || 100;
    const currentTime:number = new Date().getTime();
    const lastTime:number = Number(localStorage.getItem('last time'));

    if (lastTime !== 0 && currentTime - lastTime > 10000) {
        uahElement += 10;
        localStorage.setItem('item', String(uahElement));
    }

    localStorage.setItem('last time', currentTime.toString());

    blockElement.innerText = uahElement + ' ' + 'UAH';
    document.body.appendChild(blockElement);

// #NKB0tgWIK1G
//
// ***PAGINATION
//
//     зробити масив на 100 об'єктів та дві кнопки prev next
//
//     при завантаженні сторінки з'являються перші 10 об'єктів.
//
//     При натисканні next виводяться наступні 10 об'єктів
//
//     При натисканні prev виводяться попередні 10 об'єктів
//

    type LocationType={
        title:string;
        type:string;
    }
    let locations:LocationType[] = [
        {
            "title": "м. Київ",
            "type": "city"
        },
        {
            "title": "Житомирська область",
            "type": "oblast"
        },
        {
            "title": "Харківська область",
            "type": "oblast"
        },
        {
            "title": "Вінницька область",
            "type": "oblast"
        },
        {
            "title": "Чернігівська область",
            "type": "oblast"
        },
        {
            "title": "Дніпропетровська область",
            "type": "oblast"
        },
        {
            "title": "Черкаська область",
            "type": "oblast"
        },
        {
            "title": "Волинська область",
            "type": "oblast"
        },
        {
            "title": "Київська область",
            "type": "oblast"
        },
        {
            "title": "Миколаївська область",
            "type": "oblast"
        },
        {
            "title": "Рівненська область",
            "type": "oblast"
        },
        {
            "title": "Сумська область",
            "type": "oblast"
        },
        {
            "title": "Тернопільська область",
            "type": "oblast"
        },
        {
            "title": "Краматорський район",
            "type": "raion"
        },
        {
            "title": "Кіровоградська область",
            "type": "oblast"
        },
        {
            "title": "Хмельницька область",
            "type": "oblast"
        },
        {
            "title": "Запорізька область",
            "type": "oblast"
        },
        {
            "title": "Одеська область",
            "type": "oblast"
        },
        {
            "title": "Полтавська область",
            "type": "oblast"
        },
        {
            "title": "Львівська область",
            "type": "oblast"
        },
        {
            "title": "м. Кривий Ріг",
            "type": "city"
        },
        {
            "title": "Криворізька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Івано-Франківська область",
            "type": "oblast"
        },
        {
            "title": "Чернівецька область",
            "type": "oblast"
        },
        {
            "title": "Ізюмський район",
            "type": "raion"
        },
        {
            "title": "Бахмутська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Васильків",
            "type": "city"
        },
        {
            "title": "Васильківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Білоцерківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Біла Церква",
            "type": "city"
        },
        {
            "title": "Донецька область",
            "type": "oblast"
        },
        {
            "title": "Покровський район",
            "type": "raion"
        },
        {
            "title": "Уманська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Бахмутський район",
            "type": "raion"
        },
        {
            "title": "Закарпатська область",
            "type": "oblast"
        },
        {
            "title": "Лубенська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Лубни",
            "type": "city"
        },
        {
            "title": "Полтавська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Полтава",
            "type": "city"
        },
        {
            "title": "м. Старокостянтинів",
            "type": "city"
        },
        {
            "title": "Старокостянтинівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Миколаїв",
            "type": "city"
        },
        {
            "title": "Миколаївська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Торецька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Кропивницький район",
            "type": "raion"
        },
        {
            "title": "Першотравенська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Нікопольська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Нікополь",
            "type": "city"
        },
        {
            "title": "м. Першотравенськ",
            "type": "city"
        },
        {
            "title": "Одеський район",
            "type": "raion"
        },
        {
            "title": "м. Черкаси",
            "type": "city"
        },
        {
            "title": "Черкаська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Добропільська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Херсонська область",
            "type": "oblast"
        },
        {
            "title": "Сумська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Суми",
            "type": "city"
        },
        {
            "title": "Первомайська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Краматорська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Макарівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Краматорськ",
            "type": "city"
        },
        {
            "title": "Миргородська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Бориспіль",
            "type": "city"
        },
        {
            "title": "Броварська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Миргород",
            "type": "city"
        },
        {
            "title": "Бориспільська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Бровари",
            "type": "city"
        },
        {
            "title": "м. Вознесенськ",
            "type": "city"
        },
        {
            "title": "Коростенський район",
            "type": "raion"
        },
        {
            "title": "м. Первомайськ",
            "type": "city"
        },
        {
            "title": "Миронівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Вознесенський район",
            "type": "raion"
        },
        {
            "title": "Синельниківський район",
            "type": "raion"
        },
        {
            "title": "Фастівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Вознесенська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Житомирський район",
            "type": "raion"
        },
        {
            "title": "Дружківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Фастів",
            "type": "city"
        },
        {
            "title": "Слов'янська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Запорізький район",
            "type": "raion"
        },
        {
            "title": "м. Слов'янськ",
            "type": "city"
        },
        {
            "title": "м. Кременчук",
            "type": "city"
        },
        {
            "title": "Ніжинський район",
            "type": "raion"
        },
        {
            "title": "м. Ватутіне",
            "type": "city"
        },
        {
            "title": "Ватутінська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Кременчуцька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Пологівський район",
            "type": "raion"
        },
        {
            "title": "Дніпровська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Дніпро",
            "type": "city"
        },
        {
            "title": "Лозівський район",
            "type": "raion"
        },
        {
            "title": "Покровська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Обухів",
            "type": "city"
        },
        {
            "title": "Узинська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Шепетівський район",
            "type": "raion"
        },
        {
            "title": "Пирятинська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Сумський район",
            "type": "raion"
        },
        {
            "title": "Харківський район",
            "type": "raion"
        },
        {
            "title": "Жашківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Пирятин",
            "type": "city"
        },
        {
            "title": "Павлоградський район",
            "type": "raion"
        },
        {
            "title": "Голованівський район",
            "type": "raion"
        },
        {
            "title": "Обухівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Подільський район",
            "type": "raion"
        },
        {
            "title": "м. Охтирка",
            "type": "city"
        },
        {
            "title": "Мар'їнська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Мелітополь",
            "type": "city"
        },
        {
            "title": "Куп’янський район",
            "type": "raion"
        },
        {
            "title": "Святогірська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Рівне",
            "type": "city"
        },
        {
            "title": "Бородянська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Роздільнянський район",
            "type": "raion"
        },
        {
            "title": "Запорізька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Шосткинська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Болградський район",
            "type": "raion"
        },
        {
            "title": "Прилуцький район",
            "type": "raion"
        },
        {
            "title": "Олешківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Березівський район",
            "type": "raion"
        },
        {
            "title": "Очаківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Смілянська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Очаків",
            "type": "city"
        },
        {
            "title": "Рівненська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Первомайський район",
            "type": "raion"
        },
        {
            "title": "Ізмаїльський район",
            "type": "raion"
        },
        {
            "title": "Сквирська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Шостка",
            "type": "city"
        },
        {
            "title": "Мелітопольська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Маріупольський район",
            "type": "raion"
        },
        {
            "title": "Охтирська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Білгород-Дністровський район",
            "type": "raion"
        },
        {
            "title": "м. Запоріжжя",
            "type": "city"
        },
        {
            "title": "м. Коростень",
            "type": "city"
        },
        {
            "title": "Луганська область",
            "type": "oblast"
        },
        {
            "title": "м. Житомир",
            "type": "city"
        },
        {
            "title": "Курахівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Черкаський район",
            "type": "raion"
        },
        {
            "title": "Новоград-Волинський район",
            "type": "raion"
        },
        {
            "title": "Костянтинівська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Переяславська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Новоукраїнський район",
            "type": "raion"
        },
        {
            "title": "Уманський район",
            "type": "raion"
        },
        {
            "title": "Коростенська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Переяслав",
            "type": "city"
        },
        {
            "title": "Шосткинський район",
            "type": "raion"
        },
        {
            "title": "Великоновосілківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Чернігівський район",
            "type": "raion"
        },
        {
            "title": "Радомишльська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Вугледарська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Звенигородський район",
            "type": "raion"
        },
        {
            "title": "м. Конотоп",
            "type": "city"
        },
        {
            "title": "Вишгородська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Гребінківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Сарненський район",
            "type": "raion"
        },
        {
            "title": "Бердянський район",
            "type": "raion"
        },
        {
            "title": "Миколаївський район",
            "type": "raion"
        },
        {
            "title": "Гостомелська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Дубровицька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Українська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Сарненська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Воскресенська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Маріуполь",
            "type": "city"
        },
        {
            "title": "Чугуївський район",
            "type": "raion"
        },
        {
            "title": "Охтирський район",
            "type": "raion"
        },
        {
            "title": "Житомирська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "м. Сарни",
            "type": "city"
        },
        {
            "title": "Широківська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Славутицька територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Золотоніський район",
            "type": "raion"
        },
        {
            "title": "Конотопська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Волноваський район",
            "type": "raion"
        },
        {
            "title": "Донецький район",
            "type": "raion"
        },
        {
            "title": "Маріупольська територіальна громада",
            "type": "hromada"
        },
        {
            "title": "Вараський район",
            "type": "raion"
        },
        {
            "title": "м. Славутич",
            "type": "city"
        }
    ];

    const divList:HTMLDivElement = document.createElement('div');
    const prevBtn:HTMLButtonElement = document.createElement('button');
    prevBtn.innerText = 'prev';
    const nextBtn:HTMLButtonElement = document.createElement('button');
    nextBtn.innerText = 'next';
    let page:number = 0;

    const render:()=>void = function ():void {
        divList.innerText = '';
        for (let i = page; i < page + 10 && i < locations.length; i++) {
            const location:LocationType = locations[i];
            const locParagraph:HTMLParagraphElement = document.createElement('p');
            locParagraph.innerText = `${location.title} - ${location.type}`
            divList.appendChild(locParagraph);
        }
    };
    render();

    nextBtn.addEventListener('click', function (event) {
        if (page + 10 < locations.length) {
            page += 10;
            render();
        }

    })
    prevBtn.addEventListener('click', function (event) {
            if (page-10 >= 0) {
                page -= 10;
                render();

            }
        }
    )


    document.body.append(divList, prevBtn, nextBtn);


}