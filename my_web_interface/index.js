// Базова URopenHAB
const BASE_URL = 'http://localhost:8080';

// Ім'я нашого елемента в lighting.items
const ITEM_NAME = 'MyLightSwitch';

// Поточний стан 
let currentState = 'OFF';

// елементи на сторінці
const lightButton = document.querySelector('#lightButton');
const statusSpan = document.querySelector('#status span');

//  обробник події для кнопки
lightButton.addEventListener('click', () => {
    // Визначаємо, яку команду надіслати
    let commandToSend = (currentState === 'OFF') ? 'ON' : 'OFF';

    // Відправляємо команду на openHAB
    sendCommandToItem(ITEM_NAME, commandToSend);
});

// Функція для відправки HTTP POST запиту 
function sendCommandToItem(itemName, command) {
    fetch(`${BASE_URL}/rest/items/${itemName}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'text/plain'
        },
        body: command
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        console.log(`Command '${command}' sent to item '${itemName}' successfully.`);
        
        currentState = command;
        statusSpan.textContent = command;
        lightButton.textContent = (command === 'OFF') ? 'Ввімкнути' : 'Вимкнути';
        // Змінюємо колір кнопки
        lightButton.className = (command === 'OFF') ? 'off' : 'on';
    })
    .catch(error => {
        console.error('There was a problem with your fetch operation:', error);
    });
}