const description = document.getElementById('description');
const changeTextBtn = document.getElementById('changeTextBtn');
const addListItemBtn = document.getElementById('addListItemBtn');
const removeElementBtn = document.getElementById('removeElementBtn');
const tipsList = document.getElementById('tipsList');

let isOriginalText = true;

changeTextBtn.addEventListener('click', () => {
    if (isOriginalText) {
        description.textContent = "Photography helps me see the world from a unique perspective.";
    } else {
        description.textContent = "Photography allows me to capture and preserve beautiful moments in life.";
    }
    isOriginalText = !isOriginalText;
});

addListItemBtn.addEventListener('click', () => {
    const newTip = document.createElement('li');
    newTip.textContent = "Experiment with different angles and perspectives.";
    tipsList.appendChild(newTip);
});

removeElementBtn.addEventListener('click', () => {
    if (tipsList.lastElementChild) {
        tipsList.removeChild(tipsList.lastElementChild);
    }
});
