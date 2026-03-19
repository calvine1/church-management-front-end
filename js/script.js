/* js/script.js */

/* =========================
   MODALS: Members & Visitors
========================= */
const addMemberBtn = document.querySelector('.add-member-btn');
const modal = document.getElementById('addMemberModal');
const closeBtn = document.querySelector('.close-btn');

if(addMemberBtn && modal && closeBtn){
  addMemberBtn.addEventListener('click', () => {
    modal.style.display = 'block';
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (e) => {
    if(e.target == modal){
      modal.style.display = 'none';
    }
  });
}

// Visitor Modal
const addVisitorBtn = document.querySelector('.add-visitor-btn');
const visitorModal = document.getElementById('addVisitorModal');

if(addVisitorBtn && visitorModal){
  addVisitorBtn.addEventListener('click', () => {
    visitorModal.style.display = 'block';
  });

  const visitorClose = visitorModal.querySelector('.close-btn');
  if(visitorClose){
    visitorClose.addEventListener('click', () => {
      visitorModal.style.display = 'none';
    });
  }

  window.addEventListener('click', (e) => {
    if(e.target == visitorModal){
      visitorModal.style.display = 'none';
    }
  });
}

/* =========================
   SIDEBAR ACTIVE LINK
========================= */
const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
const currentPage = location.pathname.split("/").pop();

sidebarLinks.forEach(link => {
  if(link.getAttribute('href') === currentPage){
    link.classList.add('active');
  }
});

/* =========================
   SIDEBAR TOGGLE (ESC key)
========================= */
const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');

document.addEventListener('keydown', e => {
  if(e.key === "Escape"){
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
  }
});

/* =========================
   SEARCH TABLES
========================= */
const searchInputs = document.querySelectorAll('.search-input');

searchInputs.forEach(input => {
  input.addEventListener('keyup', function(){
    const filter = this.value.toUpperCase();
    const table = this.nextElementSibling;
    if(!table) return;

    const tr = table.getElementsByTagName("tr");

    for(let i = 1; i < tr.length; i++){
      let tdFound = false;
      const tds = tr[i].getElementsByTagName("td");

      for(let j = 0; j < tds.length; j++){
        if(tds[j].textContent.toUpperCase().indexOf(filter) > -1){
          tdFound = true;
          break;
        }
      }

      tr[i].style.display = tdFound ? "" : "none";
    }
  });
});

/* =========================
   BUTTON PLACEHOLDER ALERTS
========================= */
const addButtons = document.querySelectorAll('button');

addButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if(
      !btn.classList.contains('add-member-btn') &&
      !btn.classList.contains('add-visitor-btn')
    ){
      alert(`${btn.textContent} clicked! (Frontend placeholder)`);
    }
  });
});

/* =========================
   CHECKBOX HIGHLIGHT
========================= */
const tables = document.querySelectorAll('table');

tables.forEach(table => {
  table.addEventListener('change', e => {
    if(e.target.type === 'checkbox'){
      const row = e.target.closest('tr');

      if(e.target.checked){
        row.style.backgroundColor = '#dff0d8';
      } else {
        row.style.backgroundColor = '';
      }
    }
  });
});

/* =========================
   ROLE-BASED LOGIN SYSTEM
========================= */
const loginForm = document.getElementById('loginForm');

if(loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // SUPER ADMIN
    if(username === "superadmin" && password === "1234"){
      alert("Welcome Super Admin");
      window.location.href = "superadmin-dashboard.html";
    }

    // CHURCH ADMIN
    else if(username === "admin" && password === "1234"){
      alert("Welcome Church Admin");
      window.location.href = "dashboard.html";
    }

    // MEMBER
    else if(username === "member" && password === "1234"){
      alert("Welcome Member");
      window.location.href = "member-dashboard.html";
    }

    // INVALID
    else{
      alert("Invalid login details");
    }
  });
}