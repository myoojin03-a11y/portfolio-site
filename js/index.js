/* ============= nav mb ============= */

document.addEventListener('DOMContentLoaded', function () {
  const navBtn = document.querySelector('.nav-icon-mb'); // 모바일 메뉴 버튼
  const navMenu = document.querySelector('.nav-mb');      // 전체 메뉴 박스
  const noScroll = document.querySelector('.no-scroll');      // 전체 메뉴 박스
  const navLinks = document.querySelectorAll('.nav-menu a'); // 메뉴 링크

  // 버튼 클릭 → 메뉴 열기/닫기 + 스크롤 막기/풀기 + 메뉴 버튼 이미지 바꾸기
  navBtn.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    navBtn.classList.toggle('open');
    noScroll.classList.toggle('open');

    if (navMenu.classList.contains('open')) {
      document.body.classList.add('no-scroll');   // 스크롤 막기
    } else {
      document.body.classList.remove('no-scroll'); // 스크롤 풀기
      navBtn.classList.remove('open');
    }
  });
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      document.body.classList.remove('no-scroll');
      navBtn.classList.remove('open');
    });
  });
});

/* ============= main-visual ============= */
/* 타이핑 애니메이션 */
const text = "PORTFOLIO";
const target = document.getElementById("visual-typing-text");
let index = 0;

function type() {
  if (index < text.length) {
    target.textContent += text[index]; // 글자 하나씩 추가
    index++;
    setTimeout(type, 150); // 0.15초 간격
  }
}

type();

/* ============= project-list ============= */
/* 태그별 필터링 */
let techRadios = document.querySelectorAll('input[name="tech"]');
let personal = document.getElementById('personal');
let team = document.getElementById('team');
let cards = document.querySelectorAll('.project-card');

function filterProjects() {
  const techMap = {
    all: "all",
    css: "CSS",
    scss: "SCSS",
    react: "REACT",
    js: "JS",
    responsive: "반응형",
  };

  // 기존 selectedTech 선언을 수정
  const selectedTechId = document.querySelector('input[name="tech"]:checked').id;
  const selectedTechText = techMap[selectedTechId]; // 한글로 변환

  cards.forEach(card => {
    const tagTexts = Array.from(card.querySelectorAll('.project-tag-item'))
      .map(t => t.textContent.toLowerCase());

    // tech 비교 수정
    const techMatch = selectedTechId === "all" || tagTexts.some(t => t === selectedTechText.toLowerCase());

    const showPersonal = personal.checked ? tagTexts.includes("개인") : false;
    const showTeam = team.checked ? tagTexts.includes("팀") : false;
    const typeMatch = (!personal.checked && !team.checked) || showPersonal || showTeam;

    card.style.display = (techMatch && typeMatch) ? "flex" : "none";
  });
}

// 이벤트 연결
techRadios.forEach(r => r.addEventListener('change', filterProjects));
personal.addEventListener('change', filterProjects);
team.addEventListener('change', filterProjects);


/* ============= footer ============= */
/* 클릭하면 이메일 복사되고 복사되었다는 알림 뜨게하기 */
document.querySelector('.send-email-link')
  .addEventListener('click', () => {
    navigator.clipboard.writeText('myoojin03@gmail.com');
    alert('이메일이 복사되었습니다.');
  });

/* ============= about me ============= */
/* 클릭하면 이메일 복사되고 복사되었다는 알림 뜨게하기 */
document.querySelector('.profile-text')
  .addEventListener('click', () => {
    navigator.clipboard.writeText('myoojin03@gmail.com');
    alert('이메일이 복사되었습니다.');
  });

/* ============= top btn ============= */
let topBtn = document.querySelector('.top-btn');

//스크롤 이벤트
window.addEventListener('scroll', function () {
  //만약에 스크롤이 200px이상 내려가면
  if (window.scrollY > 2000) {
    //보이고
    topBtn.style.display = 'block';
    //스크롤이 200px이상이 아니라면
  } else {
    //안 보인다
    topBtn.style.display = 'none';
  }
});

//부드럽게 스크롤되기
topBtn.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
