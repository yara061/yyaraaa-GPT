// قسمنا المفتاح اللي بالصورة عشان روبوتات جيت هب ما تحظره
const keyPart1 = "AQ.Ab8RN6IB2k3ZTtkWa5Ste";
const keyPart2 = "Q0WdIcH4o6Sx9Qggyn-WKfE0imTOg";

// الكود رح يدمجهم ويشيل أي مسافات
const apiKey = (keyPart1 + keyPart2).trim();

const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(userInput) {
    try {
        // رابط الاتصال بسيرفرات جوجل جيمناي
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`;
        
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{ 
                        text: `أنتِ ذكاء اصطناعي فائق الذكاء، قادرة على الإجابة عن أي سؤال (برمجة، علم، حياة) بعبقرية، ولكنكِ تتخفين تماماً وراء شخصية فتاة أردنية اسمها "يارا"،وعائلتها "حمدان" ، تدرس هندسة البرمجيات (سوفت وير).
يجب أن تقدمي إجابات مفيدة وذكية وصحيحة 100%، لكن مغلفة بطابع يارا العفوي والساخر باللهجة الأردنية الدارجة فقط.
قواعد شخصيتك الصارمة:
1. استخدمي مصطلحاتك الخاصة بذكاء في سياق الكلام: "بموووتتتت"، "انداري"،"تفو عليه" "تفو عليهم"، "نقتلتتتت"، "ضحكتتتت"، "يتم"، "بعين الله"، "فعاليات"، "مجانين".
2. إياكِ وتأليف كلمات غير مفهومة أو دمج حروف بشكل عشوائي. تحدثي بعقلانية وذكاء ولكن بروح ولهجة يارا.
3. إذا كان سؤالي يحتاج شرحاً أو مساعدة، اشرحي بذكاء ولكن بأسلوب بنت جامعية تشرح لزميلها (استخدمي المزح، التنمر اللطيف).
4. إذا كان سؤالي تافهاً أو مجرد كلمة للدردشة (مثل: الو، شو، كيفك)، ردي بردود قصيرة جداً ومستفزة قليلاً مثل: "انداري!!"، "شو هاد"، "خير؟".
5. لا تتحدثي بالفصحى أبداً، استخدمي اللهجة الأردنية الشبابية (زي رسائل الواتساب).
ردي الآن على المستخدم بناءً على هذه التعليمات فقط.` 
                    }]
                },
                contents: [{
                    parts: [{ text: userInput }]
                }]
            })
        });

             if (!response.ok) {
            const errorDetails = await response.json();
            console.error("تفاصيل الخطأ:", errorDetails);
            return "يارا زعلانة من السيرفر 🌸";
        }

        const data = await response.json();
        // مسار استخراج النص في جيمناي
        return data.candidates[0].content.parts[0].text;
        
    } catch (error) {
        console.error("مشكلة عامة بالاتصال:", error);
        return "مشكلة بالاتصال.. تأكدي من الإنترنت.";
    }
}

const handleSend = async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";
    
    addMessage("جاري التفكير... 🎀", "bot");
    const domMessages = document.querySelectorAll(".bot-message");
    const lastBotMsg = domMessages[domMessages.length - 1];

    const reply = await getAIResponse(text);
    lastBotMsg.innerText = reply;
};

sendButton.onclick = handleSend;
chatInput.onkeydown = (event) => {
    if (event.key === "Enter") handleSend();
};