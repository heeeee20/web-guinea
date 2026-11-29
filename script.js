// 메인 페이지: 요소 찾기 → 클릭 이벤트 → 할 일
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector("#siteMenu");

// 운세 페이지에는 햄버거 버튼이 없으므로 조건문으로 구분합니다.
if (hamburger) {
  const regionButtons = document.querySelectorAll(".region-choice");
  const sections = document.querySelectorAll(".area-section");
  const menuButtons = document.querySelectorAll("#siteMenu button");

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("hide");
  });

  regionButtons.forEach(button => {
    button.addEventListener("click", () => {
      const area = button.value;
      // 선택한 지역만 보여 줍니다.
      sections.forEach(section => {
        section.classList.add("hide");
        if (section.id === area) {
          section.classList.remove("hide");
        }
      });
      // 선택한 기니의 말풍선만 표시합니다.
      regionButtons.forEach(regionButton => {
        regionButton.classList.remove("selected");
        if (regionButton.value === area) {
          regionButton.classList.add("selected");
        }
      });
    });
  });

  // 햄버거 안에서 지역을 선택하면 메뉴를 닫습니다.
  menuButtons.forEach(button => {
    button.addEventListener("click", () => {
      menu.classList.add("hide");
    });
  });
}

// 운세 페이지에서 사용할 요소를 찾습니다.
const drawFortune = document.querySelector("#drawFortune");
if (drawFortune) {
  const guinea = document.querySelector("#fortuneGuinea");
  const result = document.querySelector("#fortuneResult");
  const message = document.querySelector("#fortuneMessage");
  const dish = document.querySelector("#fortuneMenu");
  const drawLabel = document.querySelector("#drawFortuneLabel");
  const drawIcon = document.querySelector("#drawFortuneIcon");

  // 같은 번호의 사진, 설명, 문구, 메뉴가 한 세트입니다.
  const photos = [
    "./images/guinea/IMG_2668.JPG",
    "./images/guinea/IMG_2666.JPG",
    "./images/guinea/IMG_2667.JPG",
    "./images/guinea/IMG_2479.JPG",
    "./images/guinea/IMG_2669.JPG",
    "./images/guinea/IMG_2671.JPG",
    "./images/guinea/IMG_2670.JPG"
  ];

  const descriptions = [
    "그릇 옆에 기니피그",
    "국물 기니피그",
    "샌드위치 기니피그",
    "나란히 앉은 일곱 마리의 기니피그",
    "찻잔 기니피그",
    "요리사 기니피그",
    "초밥 기니피그"
  ];

  const messages = [
    "오늘은 매콤한 마라탕으로 스트레스 푸는 날.\n기다리던 좋은 소식이 찾아올 기니!",
    "오늘은 뜨끈한 국물로 마음까지 든든해지는 날.\n소소한 행복이 찾아올 기니!",
    "오늘은 양식을 천천히 즐기며 여유를 찾는 날.\n느긋하게 보낸 시간만큼 행운이 커질 기니!",
    "오늘은 든든하게 기운을 채우는 날.\n새로운 선택이 좋은 결과로 이어질 기니!",
    "오늘은 달달한 디저트로 기분을 달래는 날.\n달콤한 일이 생길 기니!",
    "오늘은 매콤달콤한 떡볶이로 기분을 풀어 주는 날.\n예상치 못한 즐거움이 따라올 기니!",
    "오늘은 초밥 한 점씩 맛보며 잠깐 숨을 고르는 날.\n뜻밖의 좋은 소식이 찾아올 기니!"
  ];

  const menus = [
    "마라탕",
    "국밥",
    "파스타",
    "삼겹살",
    "케이크",
    "떡볶이",
    "초밥"
  ];

  drawFortune.addEventListener("click", () => {
    // 0~6 사이의 무작위 정수를 뽑습니다. 같은 운세도 다시 나올 수 있습니다.
    const pick = Math.floor(Math.random() * menus.length);
    guinea.src = photos[pick];
    guinea.alt = descriptions[pick];
    message.textContent = messages[pick];
    dish.textContent = menus[pick];

    // 단체 사진만 잘리지 않도록 합니다.
    guinea.classList.remove("group-photo");
    if (pick === 3) {
      guinea.classList.add("group-photo");
    }
    // 첫 화면 디자인을 제거하고 결과를 표시합니다.
    guinea.classList.remove("fortune-cover");
    result.classList.remove("hide");
    drawFortune.classList.remove("fortune-first-draw");
    drawIcon.classList.remove("hide");
    drawLabel.textContent = "다시 뽑기!";
  });
}
