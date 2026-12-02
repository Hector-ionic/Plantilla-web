// script.js
document.addEventListener('DOMContentLoaded', ()=> {
  const page = location.pathname.split('/').pop();

  // LOGIN redirige a dashboard
  if (page === 'login.html') {
    initLogin();
    return;
  }

  // Sin rol → login
  const role = localStorage.getItem('role');
  if (!role) {
    location.href = 'login.html';
    return;
  }

  // INIT COMUN: mostrar botones solo para admin/docente
  ['btnAddEvent', 'btnAddTask'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn && (role === 'admin' || role === 'docente')) {
      btn.classList.remove('hidden');
    }
  });

  // RUTAS
  if (page === 'dashboard.html') {
    loadEvents(); loadTasks(); loadMsgs();
    updateCounters();
  }
  if (page === 'eventos.html') {
    initEventos();
    loadEvents();
  }
  if (page === 'tareas.html') {
    initTareas();
    loadTasks();
  }
  if (page === 'mensajes.html') {
    initChat();
    loadMsgs();
  }
});


// ——— LOGIN ———
function initLogin() {
  const valid = { admin:'admin', docente:'docente' };
  document.getElementById('btnLogin').onclick = () => {
    const u = user.value, p = pass.value;
    if (valid[u] === p) {
      localStorage.setItem('role', u);
      location.href = 'dashboard.html';
    } else {
      errLogin.classList.remove('hidden');
    }
  };
}



// ——— EVENTOS ———
function initEventos() {
  btnAddEvent.onclick = () => formEvent.classList.toggle('hidden');
  saveEvent.onclick = () => {
    const evs = JSON.parse(localStorage.getItem('events') || '[]');
    const reader = new FileReader();
    reader.onload = () => {
      evs.unshift({
        title: evTitle.value,
        date:  evDate.value,
        desc:  evDesc.value,
        img:   reader.result
      });
      localStorage.setItem('events', JSON.stringify(evs));
      formEvent.classList.add('hidden');
      renderEvents(evs);
      if (location.pathname.endsWith('dashboard.html')) updateCounters();
    };
    if (evImg.files[0]) reader.readAsDataURL(evImg.files[0]);
  };
}
function loadEvents() {
  const evs = JSON.parse(localStorage.getItem('events') || '[]');
  renderEvents(evs);
}
function renderEvents(arr) {
  eventList.innerHTML = '';
  arr.forEach(ev => {
    const c = document.createElement('div');
    c.className = 'event-card';
    c.innerHTML = `
      <img src="${ev.img}" alt="">
      <div class="event-info">
        <h3>${ev.title}</h3>
        <p>Fecha: ${ev.date}</p>
        <p>${ev.desc}</p>
      </div>`;
    eventList.append(c);
  });
}



// ——— TAREAS ———
function initTareas() {
  btnAddTask.onclick = () => formTask.classList.toggle('hidden');
  tkNivel.onchange = e => {
    tkCurso.innerHTML = '';
    if (!e.target.value) return tkCurso.disabled = true;
    tkCurso.disabled = false;
    for (let i = 1; i <= 6; i++) {
      ['A','B'].forEach(p => {
        const o = document.createElement('option');
        o.value = `${i}° ${p}`; o.textContent = `${i}° ${p}`;
        tkCurso.append(o);
      });
    }
  };
  saveTask.onclick = () => {
    const tks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tks.unshift({
      title: tkTitle.value,
      nivel: tkNivel.value,
      curso: tkCurso.value,
      date:  tkDate.value,
      desc:  tkDesc.value
    });
    localStorage.setItem('tasks', JSON.stringify(tks));
    formTask.classList.add('hidden');
    renderTasks(tks);
    if (location.pathname.endsWith('dashboard.html')) updateCounters();
  };
}
function loadTasks() {
  const tks = JSON.parse(localStorage.getItem('tasks') || '[]');
  renderTasks(tks);
}
function renderTasks(arr) {
  taskList.innerHTML = '';
  arr.forEach(t => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${t.title}</td>
      <td>${t.nivel} ${t.curso}</td>
      <td>${t.date}</td>
      <td>${t.desc}</td>`;
    taskList.append(tr);
  });
}



// ——— CHAT ———
function initChat() {
  sendMsg.onclick = () => {
    if (!chatText.value) return;
    const msgs = JSON.parse(localStorage.getItem('msgs') || '[]');
    msgs.push({
      author: 'Usuario',
      text:   chatText.value,
      time:   new Date().toLocaleTimeString()
    });
    localStorage.setItem('msgs', JSON.stringify(msgs));
    chatText.value = '';
    renderMsgs(msgs);
    if (location.pathname.endsWith('dashboard.html')) updateCounters();
  };
}
function loadMsgs() {
  const msgs = JSON.parse(localStorage.getItem('msgs') || '[]');
  renderMsgs(msgs);
}
function renderMsgs(arr) {
  chatWindow.innerHTML = '';
  arr.forEach(m => {
    const d = document.createElement('div');
    d.className = 'message sent';
    d.innerHTML = `
      <span class="author">${m.author}:</span>
      <span class="text">${m.text}</span>
      <span class="time">${m.time}</span>`;
    chatWindow.append(d);
  });
}



// ——— CONTADORES (solo en dashboard) ———
function updateCounters() {
  document.getElementById('cntCursos').textContent = 12;                                  // fijo o dinámico
  document.getElementById('cntEventos').textContent = JSON.parse(localStorage.getItem('events')||'[]').length;
  document.getElementById('cntTasks').textContent   = JSON.parse(localStorage.getItem('tasks')||'[]').length;
  document.getElementById('cntMsgs').textContent    = JSON.parse(localStorage.getItem('msgs')||'[]').length;
}
