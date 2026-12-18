{
    const sessionList:string[] = JSON.parse(localStorage.getItem('sessionList') || '[]');
    const divElement:HTMLElement|null = document.getElementById('list');
    const ulList:HTMLUListElement = document.createElement('ul');
    for (const item of sessionList) {
        const liElement:HTMLLIElement = document.createElement('li');
        liElement.innerText=item;
        ulList.appendChild(liElement);
    }

if(divElement){
    divElement.appendChild(ulList);
}


}