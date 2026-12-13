const cafes = [
    {
        id: 1,
        name: "午後日常咖啡",
        area: "中山區",
        price: "$$",
        description: "在城市裡享受一段悠閒的午後時光，適合閱讀、工作與朋友聚會。",
        address: "台北市中山區（測試地址）",
        hours: "10:00－20:00（測試時間）",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800",
        moods: ["讀書工作", "約會聊天"]
    },
    {
        id: 2,
        name: "小巷咖啡研究室",
        area: "大安區",
        price: "$$$",
        description: "藏在巷弄裡的特色咖啡空間，適合享受咖啡與甜點。",
        address: "台北市大安區（測試地址）",
        hours: "11:00－21:00（測試時間）",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
        moods: ["拍照打卡", "約會聊天"]
    },
    {
        id: 3,
        name: "日光角落 Cafe",
        area: "信義區",
        price: "$$",
        description: "享受陽光與咖啡交織的美好時光。",
        address: "台北市信義區（測試地址）",
        hours: "09:00－19:00（測試時間）",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
        moods: ["讀書工作", "拍照打卡"]
    },
    {
        id: 4,
        name: "慢慢咖啡館",
        area: "中正區",
        price: "$",
        description: "適合放慢腳步、閱讀與休息的小空間。",
        address: "台北市中正區（測試地址）",
        hours: "08:30－18:00（測試時間）",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
        moods: ["讀書工作", "約會聊天"]
    },
    {
        id: 5,
        name: "木質調咖啡",
        area: "大安區",
        price: "$$",
        description: "溫暖木質風格，適合拍照與聊天。",
        address: "台北市大安區（測試地址）",
        hours: "10:00－20:00（測試時間）",
        image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800",
        moods: ["拍照打卡", "約會聊天"]
    },
    {
        id: 6,
        name: "城市窗邊咖啡",
        area: "中山區",
        price: "$$$",
        description: "在窗邊享受安靜的咖啡時光。",
        address: "台北市中山區（測試地址）",
        hours: "12:00－22:00（測試時間）",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
        moods: ["讀書工作", "拍照打卡"]
    }
];

let favorites = JSON.parse(
    localStorage.getItem("cafeFavorites") || "[]"
).map(Number);

let currentArea = "all";
let currentKeyword = "";
let currentMood = "";

function renderCafes() {
    const cafeList = document.getElementById("cafeList");

    const filteredCafes = cafes.filter(cafe => {
        const matchArea =
            currentArea === "all" || cafe.area === currentArea;

        const matchKeyword =
            cafe.name.includes(currentKeyword) ||
            cafe.area.includes(currentKeyword);

        const matchMood =
            currentMood === "" || cafe.moods.includes(currentMood);

        return matchArea && matchKeyword && matchMood;
    });

    if (filteredCafes.length === 0) {
        cafeList.innerHTML = "<p>找不到符合條件的咖啡廳。</p>";
        return;
    }

    cafeList.innerHTML = filteredCafes.map(cafe => `
        <article class="cafe-card" data-id="${cafe.id}">
            <img src="${cafe.image}" alt="${cafe.name}">

            <div class="cafe-info">
                <p class="cafe-area">${cafe.area}・${cafe.price}</p>

                <h3>${cafe.name}</h3>

                <p>${cafe.description}</p>

                <div class="cafe-actions">
                    <button
                        class="favorite-btn"
                        data-id="${cafe.id}">
                        ${favorites.includes(cafe.id) ? "♥ 已收藏" : "♡ 收藏"}
                    </button>

                    <button
                        class="detail-btn"
                        data-id="${cafe.id}">
                        查看詳情 →
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        currentArea = button.dataset.area;
        renderCafes();
    });
});

const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");

searchButton.addEventListener("click", () => {
    currentKeyword = searchInput.value.trim();
    renderCafes();
});

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        currentKeyword = searchInput.value.trim();
        renderCafes();
    }
});

function toggleFavorite(cafeId) {
    if (favorites.includes(cafeId)) {
        favorites = favorites.filter(id => id !== cafeId);
    } else {
        favorites.push(cafeId);
    }

    localStorage.setItem(
        "cafeFavorites",
        JSON.stringify(favorites)
    );

    renderCafes();
    renderFavorites();
    updateModalFavorite(cafeId);
}

document.getElementById("cafeList").addEventListener("click", event => {
    const favoriteButton = event.target.closest(".favorite-btn");
    const detailButton = event.target.closest(".detail-btn");
    const card = event.target.closest(".cafe-card");

    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.id));
        return;
    }

    if (detailButton) {
        openCafeModal(Number(detailButton.dataset.id));
        return;
    }

    if (card) {
        openCafeModal(Number(card.dataset.id));
    }
});

function renderFavorites() {
    const favoriteList = document.getElementById("favoriteList");

    const favoriteCafes = cafes.filter(cafe =>
        favorites.includes(cafe.id)
    );

    if (favoriteCafes.length === 0) {
        favoriteList.innerHTML = "<p>目前還沒有收藏的咖啡廳。</p>";
        return;
    }

    favoriteList.innerHTML = favoriteCafes.map(cafe => `
        <p>
            ${cafe.name}｜${cafe.area}
            <button class="favorite-remove" data-id="${cafe.id}">
                取消收藏
            </button>
        </p>
    `).join("");
}

document.getElementById("favoriteList").addEventListener("click", event => {
    const button = event.target.closest(".favorite-remove");

    if (button) {
        toggleFavorite(Number(button.dataset.id));
    }
});

const cafeModal = document.getElementById("cafeModal");
const closeModalButton = document.getElementById("closeModal");

let currentModalCafeId = null;

function openCafeModal(cafeId) {
    const cafe = cafes.find(item => item.id === cafeId);

    if (!cafe) return;

    currentModalCafeId = cafeId;

    document.getElementById("modalImage").src = cafe.image;
    document.getElementById("modalImage").alt = cafe.name;
    document.getElementById("modalArea").textContent = cafe.area;
    document.getElementById("modalName").textContent = cafe.name;
    document.getElementById("modalDescription").textContent = cafe.description;
    document.getElementById("modalPrice").textContent = cafe.price;
    document.getElementById("modalAddress").textContent = cafe.address;
    document.getElementById("modalHours").textContent = cafe.hours;
    document.getElementById("modalMood").textContent = cafe.moods.join("、");

    updateModalFavorite(cafeId);

    cafeModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCafeModal() {
    cafeModal.classList.remove("show");
    document.body.style.overflow = "";
    currentModalCafeId = null;
}

function updateModalFavorite(cafeId) {
    const button = document.getElementById("modalFavorite");

    if (favorites.includes(cafeId)) {
        button.textContent = "♥ 已收藏";
    } else {
        button.textContent = "♡ 收藏咖啡廳";
    }
}

closeModalButton.addEventListener("click", closeCafeModal);

cafeModal.addEventListener("click", event => {
    if (event.target === cafeModal) {
        closeCafeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && cafeModal.classList.contains("show")) {
        closeCafeModal();
    }
});

document.getElementById("modalFavorite").addEventListener("click", () => {
    if (currentModalCafeId !== null) {
        toggleFavorite(currentModalCafeId);
    }
});

const moodCards = document.querySelectorAll(".mood-card");

moodCards.forEach(card => {
    card.addEventListener("click", () => {
        currentMood = card.querySelector("h3").textContent;
        currentArea = "all";
        currentKeyword = "";

        searchInput.value = "";

        filterButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.area === "all"
            );
        });

        renderCafes();

        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });
    });
});

renderCafes();
renderFavorites();