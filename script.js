// 95번지 / 99번지 상업시설 층별 MD 데이터 (소개자료 기준)
const AVENUE_FLOOR_DATA = {
  "95": [
    {
      floor: "B1F",
      title: "95번지 지하 1층 (B1F)",
      zones: ["라이프스트리트", "라이프파크"],
      img: "images/plan_95_b1.jpg",
      desc: "반송역(공사중·가칭) 지하철 연결부(추진중)와 직결되는 초역세권 스트리트·몰 하이브리드 층으로, 출퇴근 유동인구가 가장 먼저 마주하는 핵심 상권입니다.",
      mdItems: "프랜차이즈 카페·베이커리·테이크아웃, 패스트푸드, 편의점, 약국, 안경원, 통신사, 세탁소, 반찬가게·식료품, 헤어·네일·뷰티살롱"
    },
    {
      floor: "1F",
      title: "95번지 지상 1층 (1F)",
      zones: ["라이프스트리트", "라이프파크"],
      img: "images/plan_95_1f.jpg",
      desc: "32m 전면 대로변과 단지 중앙 보행광장을 동시에 마주한 로드샵 중심 층으로, 뛰어난 가시성과 브랜드 홍보 효과를 누릴 수 있습니다.",
      mdItems: "플래그십 카페·브런치·디저트, 은행 ATM·부동산, 약국, 꽃집, 펫살롱, 고급 다이닝·레스토랑"
    },
    {
      floor: "2F",
      title: "95번지 지상 2층 (2F)",
      zones: ["웰니스파크", "메디파크"],
      img: "images/plan_95_2f.jpg",
      desc: "가족형 휴식·운동 시설과 전문 병의원이 결합된 층으로, 평일·주말 구분 없이 꾸준한 목적형 방문객이 유입됩니다.",
      mdItems: "대형 피트니스·스파·사우나, 키즈카페·어린이 체험관, 서점·북카페, 내과·소아청소년과·치과·한의원 등 전문 클리닉"
    },
    {
      floor: "3F",
      title: "95번지 지상 3층 (3F)",
      zones: ["에듀파크", "메디파크"],
      img: "images/plan_95_3f.jpg",
      desc: "학생·학부모 수요가 집중되는 교육 특화 공간과 메디플렉스형 병의원 존이 함께 배치되어 장기 안정 임대수익에 유리합니다.",
      mdItems: "입시·보습학원(수학·영어·논술), 예체능·외국어학원, 피부과·성형외과·정형외과·재활의학과·건강검진센터"
    },
    {
      floor: "4F",
      title: "95번지 지상 4층 (4F)",
      zones: ["컬쳐파크"],
      img: "images/plan_95_4f.jpg",
      desc: "대규모 연회와 문화 행사가 열리는 앵커 테넌트 전용 층으로, 동탄 전역에서 광역 방문객을 끌어들이는 집객 허브 역할을 합니다.",
      mdItems: "웨딩홀·컨벤션홀·연회장, 프리미엄 씨푸드·패밀리 뷔페, 돌잔치·가족연회, 문화센터·갤러리·소극장"
    }
  ],
  "99": [
    {
      floor: "B1F",
      title: "99번지 지하 1층 (B1F)",
      zones: ["웰니스파크"],
      img: "images/plan_99_b1.jpg",
      desc: "996세대 입주민과 인근 배후 세대의 건강·여가·키즈 라이프를 책임지는 대형 웰니스 특화 공간입니다.",
      mdItems: "대형 피트니스클럽, 스파·사우나·찜질방, 마사지·릴렉스 존, 대형 키즈카페·실내놀이터·키즈 스포츠, 대형 서점·북카페"
    },
    {
      floor: "1F",
      title: "99번지 지상 1층 (1F)",
      zones: ["라이프스트리트"],
      img: "images/plan_99_1f.jpg",
      desc: "동탄 센트럴파크 및 보행로와 직접 맞닿아 공원 이용객과 입주민의 일상 소비가 집중되는 개방형 스트리트 상가입니다.",
      mdItems: "테라스 카페·브런치·베이커리, 편의점, 약국, 안경원, 세탁소, 휴대폰 매장, 테이크아웃 F&B"
    },
    {
      floor: "2F",
      title: "99번지 지상 2층 (2F)",
      zones: ["에듀파크", "라이프파크"],
      img: "images/plan_99_2f.jpg",
      desc: "인근 학동초·석우중·동탄고 학생들을 위한 교육 특화 아카데미와 생활밀착형 뷰티·F&B가 어우러진 복합 층입니다.",
      mdItems: "수학·영어 입시보습학원, 독서·논술·코딩·스터디카페, 피아노·미술·태권도, 헤어살롱·필라테스·패밀리 레스토랑"
    },
    {
      floor: "3F",
      title: "99번지 지상 3층 (3F)",
      zones: ["라이프파크"],
      img: "images/plan_99_3f.jpg",
      desc: "쾌적한 실내 몰형 복도 구조를 갖춘 체류형 상가로, 목적형 전문 F&B와 뷰티·헬스케어 업종 입점에 최적화되어 있습니다.",
      mdItems: "전문 음식점(한식·일식·중식·양식·고깃집), 프리미엄 디저트·라운지, 피부관리·체형교정·스크린골프·요가·PT"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. 헤더 스크롤 효과
  const siteHeader = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });

  // 2. 95·99번지 층별 MD 스위처
  let currentBlock = "95";
  let currentFloorIdx = 0;

  const blockBtns = document.querySelectorAll(".block-btn");
  const floorPillsEl = document.getElementById("floorPills");
  const floorDetailCardEl = document.getElementById("floorDetailCard");

  function renderFloorSection() {
    const floors = AVENUE_FLOOR_DATA[currentBlock];
    const activeFloor = floors[currentFloorIdx];

    // 층 선택 알약 버튼 렌더링
    floorPillsEl.innerHTML = floors
      .map(
        (item, idx) =>
          `<button type="button" class="floor-pill ${idx === currentFloorIdx ? "active" : ""}" data-idx="${idx}">${item.floor} · ${item.zones.join(" / ")}</button>`
      )
      .join("");

    floorPillsEl.querySelectorAll(".floor-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFloorIdx = Number(btn.dataset.idx);
        renderFloorSection();
      });
    });

    // 상세 카드 렌더링
    const zoneChipsHtml = activeFloor.zones
      .map((z) => `<span class="zone-chip">${z}</span>`)
      .join("");

    floorDetailCardEl.innerHTML = `
      <div class="floor-plan-box" id="openPlanLightbox">
        <span class="zoom-badge">클릭하여 도면 확대</span>
        <img src="${activeFloor.img}" alt="${activeFloor.title} 평면도" onerror="this.src='images/avenue_hero.jpg'" />
      </div>
      <div class="floor-info-box">
        <h3>${activeFloor.title}</h3>
        <div class="floor-zone-badges">${zoneChipsHtml}</div>
        <p class="floor-desc">${activeFloor.desc}</p>
        <div class="floor-md-list">
          <strong>권장 입점 업종 (MD PLAN)</strong>
          <p>${activeFloor.mdItems}</p>
        </div>
      </div>
    `;

    // 도면 클릭 시 라이트박스 확대
    const planBox = document.getElementById("openPlanLightbox");
    if (planBox) {
      planBox.addEventListener("click", () => {
        openLightbox(activeFloor.img, `${activeFloor.title} (${activeFloor.zones.join(" · ")})`);
      });
    }
  }

  blockBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      blockBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentBlock = btn.dataset.block;
      currentFloorIdx = 0;
      renderFloorSection();
    });
  });

  renderFloorSection();

  // 3. 라이트박스 모달
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  lightboxClose.addEventListener("click", () => {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
  });

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove("open");
    }
  });

  // 4. 방문 날짜 최소값(오늘) 제한 및 연락처 자동 하이픈
  const visitDateInput = document.getElementById("visitDate");
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  visitDateInput.min = `${yyyy}-${mm}-${dd}`;

  const guestPhoneInput = document.getElementById("guestPhone");
  guestPhoneInput.addEventListener("input", (e) => {
    const nums = e.target.value.replace(/\D/g, "");
    if (nums.length <= 3) {
      e.target.value = nums;
    } else if (nums.length <= 7) {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3)}`;
    } else {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
    }
  });

  // 5. 개인정보 약관 토글
  const privacyToggleBtn = document.getElementById("privacyToggleBtn");
  const privacyDetail = document.getElementById("privacyDetail");
  privacyToggleBtn.addEventListener("click", () => {
    privacyDetail.classList.toggle("open");
    privacyToggleBtn.textContent = privacyDetail.classList.contains("open") ? "닫기" : "내용보기";
  });

  // 6. 상담예약 폼 제출 처리
  const reservationForm = document.getElementById("reservationForm");
  const confirmModal = document.getElementById("confirmModal");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmCloseBtn = document.getElementById("confirmCloseBtn");

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = guestPhoneInput.value.trim();
    const purpose = document.getElementById("consultPurpose").value;
    const block = document.getElementById("interestBlock").value;
    const date = visitDateInput.value;
    const time = document.getElementById("visitTime").value;
    const agree = document.getElementById("privacyAgree").checked;

    if (!name || phone.length < 12 || !date || !time) {
      alert("성함(업체명), 연락처, 방문 희망 날짜 및 시간대를 모두 입력해 주세요.");
      return;
    }
    if (!agree) {
      alert("개인정보 수집 및 이용에 동의해 주세요.");
      return;
    }

    confirmSummary.innerHTML = `
      <strong>${name}</strong>님, 아크메르 애비뉴 VIP 상담예약이 접수되었습니다.<br /><br />
      · 상담구분: ${purpose}<br />
      · 관심필지: ${block}<br />
      · 방문일시: ${date} (${time})<br /><br />
      전담 상업시설 매니저가 입력하신 연락처(<strong>${phone}</strong>)로 확인 안내를 드리겠습니다.
    `;
    confirmModal.classList.add("open");
    reservationForm.reset();
  });

  confirmCloseBtn.addEventListener("click", () => {
    confirmModal.classList.remove("open");
  });
});