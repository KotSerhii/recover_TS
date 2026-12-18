"use strict";
{
    const sessionList = JSON.parse(localStorage.getItem('sessionList') || '[]');
    const divElement = document.getElementById('list');
    const ulList = document.createElement('ul');
    for (const item of sessionList) {
        const liElement = document.createElement('li');
        liElement.innerText = item;
        ulList.appendChild(liElement);
    }
    if (divElement) {
        divElement.appendChild(ulList);
    }
}
