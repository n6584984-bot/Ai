// 1. ЗАМЕНИ ЭТО НА СВОЙ ТОКЕН (без него ИИ не "проснется")
const HF_TOKEN = "hf_XXXXXXXXXXXXXXXXXXXXXXXXX"; 

const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const responseDiv = document.getElementById('response');

function addMessage(text, type) {
    const message = document.createElement('div');
    message.style.padding = "10px";
    message.style.margin = "5px";
    message.style.borderRadius = "10px";
    message.style.background = type === 'user' ? "#0066cc" : "#333";
    message.innerText = (type === 'user' ? "Вы: " : "ИИ: ") + text;
    responseDiv.prepend(message);
}

async function askAI(message) {
    console.log("Отправляю запрос к ИИ..."); // Увидим в консоли
    try {
        const response = await fetch(
            "https://api-inference.huggingface.co/models/MistralAI/Mistral-7B-Instruct-v0.2",
            {
                headers: { 
                    Authorization: `Bearer ${HF_TOKEN}`,
                    "Content-Type": "application/json"
                },
                method: "POST",
                body: JSON.stringify({ inputs: message }),
            }
        );

        const result = await response.json();
        console.log("Ответ от сервера:", result); // Проверим, что пришло

        if (result.error) {
            addMessage("Ошибка: " + result.error, "ai");
        } else {
            let aiText = result[0].generated_text.replace(message, "").trim();
            addMessage(aiText, "ai");
        }
    } catch (error) {
        console.error("Ошибка запроса:", error);
        addMessage("Не удалось связаться с мозгом ИИ.", "ai");
    }
}

// Клик по кнопке
sendBtn.onclick = () => {
    console.log("Кнопка нажата!"); // Проверка работы кнопки
    const text = userInput.value;
    if (text) {
        addMessage(text, 'user');
        askAI(text);
        userInput.value = "";
    }
};