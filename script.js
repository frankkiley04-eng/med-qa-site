const defaultQA = [
    {
        category: "Symptoms",
        q: "When should I see a doctor for a fever?",
        a: "Seek medical care if a fever rises above 39.4°C (103°F), lasts more than three days, or comes with severe headache, stiff neck, rash, or trouble breathing."
    },
    {
        category: "First Aid",
        q: "How much water should I drink when dehydrated?",
        a: "Sip small amounts of clean water or oral rehydration salts (ORS) frequently rather than gulping large amounts at once. Seek urgent care if you cannot keep fluids down."
    },
    {
        category: "First Aid",
        q: "How do I treat a minor cut at home?",
        a: "Wash your hands, rinse the cut gently with clean running water, apply mild pressure with a clean cloth to stop bleeding, and cover it with a sterile bandage."
    },
    {
        category: "Prevention",
        q: "How can I prevent mosquito-borne illnesses?",
        a: "Sleep under an insecticide-treated mosquito net, wear long sleeves in the evening, use mosquito repellent, and clear standing water around your home."
    }
];

let qaData = JSON.parse(localStorage.getItem("medQA")) || defaultQA;
let currentCategory = "All";

function renderQA(items) {
    const list = document.getElementById("qaList");
    list.innerHTML = "";
    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "qa-card";
        card.innerHTML = `<span class="badge">${item.category}</span><h3>${item.q}</h3><p>${item.a}</p>`;
        list.appendChild(card);
    });
}

function setCategory(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterQA();
}

function filterQA() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const filtered = qaData.filter(item => {
        const matchesCat = currentCategory === "All" || item.category === currentCategory;
        const matchesText = item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query);
        return matchesCat && matchesText;
    });
    renderQA(filtered);
}

function addQuestion() {
    const input = document.getElementById("newQuestion");
    const cat = document.getElementById("newCategory").value;
    const text = input.value.trim();
    if (!text) return;

    qaData.unshift({
        category: cat,
        q: text,
        a: "Pending review — thank you for your question! A health contributor will add an answer soon."
    });
    localStorage.setItem("medQA", JSON.stringify(qaData));
    input.value = "";
    filterQA();
}

renderQA(qaData);
