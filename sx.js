// 十二生肖数据
const zodiacAnimals = [
  { name: "鼠", year: "子" },
  { name: "牛", year: "丑" },
  { name: "虎", year: "寅" },
  { name: "兔", year: "卯" },
  { name: "龙", year: "辰" },
  { name: "蛇", year: "巳" },
  { name: "马", year: "午" },
  { name: "羊", year: "未" },
  { name: "猴", year: "申" },
  { name: "鸡", year: "酉" },
  { name: "狗", year: "戌" },
  { name: "猪", year: "亥" },
];

// 获取随机三个不重复的生肖
function getRandomZodiac() {
  const shuffled = [...zodiacAnimals].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3);
}

// 显示生肖卡片
function displayAnimals(animals) {
  const container = document.getElementById("animalsContainer");
  container.innerHTML = "";

  animals.forEach((animal, index) => {
    const card = document.createElement("div");
    card.className = "animal-card";
    // 添加延迟动画效果
    card.style.animationDelay = `${index * 0.2}s`;

    card.innerHTML = `
            <div class="animal-name">${animal.name}</div>
            <div class="animal-year">${animal.year}</div>
        `;

    container.appendChild(card);
  });
}

// 按钮点击事件
document.getElementById("generateBtn").addEventListener("click", function () {
  // 添加按钮点击反馈
  this.classList.add("clicked");
  setTimeout(() => {
    this.classList.remove("clicked");
  }, 200);

  // 获取随机生肖并显示
  const randomAnimals = getRandomZodiac();
  displayAnimals(randomAnimals);
});

// 页面加载时初始化（可选）
window.addEventListener("load", function () {
  // 可以选择在页面加载时显示默认内容或保持空白
  // displayAnimals(getRandomZodiac()); // 如果想要默认显示可以取消注释
});
