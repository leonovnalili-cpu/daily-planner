document.addEventListener('DOMContentLoaded', () => {
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const weekContainer = document.getElementById('week');
  let currentOffset = 0;

  function getMonday(date) {
    const day = date.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    return new Date(date.setDate(date.getDate() + diff));
  }

  function getStorageKey(dayName, dateStr) {
    return `${dayName}-${dateStr}`;
  }

  function createDayCard(dayName, dateStr) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'day';

    const header = document.createElement('div');
    header.className = 'day-header';
    header.textContent = `${dayName}, ${dateStr}`;
    dayDiv.appendChild(header);

    const notesContainer = document.createElement('div');
    const storageKey = getStorageKey(dayName, dateStr);
    let savedNotes = JSON.parse(localStorage.getItem(storageKey)) || [];

    function saveNotes() {
      const inputs = notesContainer.querySelectorAll('input');
      const notes = Array.from(inputs).map(input => input.value);
      localStorage.setItem(storageKey, JSON.stringify(notes));
    }

    function addNote(value = '') {
      const input = document.createElement('input');
      input.className = 'note';
      input.placeholder = 'Заметка...';
      input.value = value;
      input.oninput = saveNotes;
      notesContainer.appendChild(input);
    }

    savedNotes.forEach(note => addNote(note));
    while (notesContainer.children.length < 3) {
      addNote();
    }

    const addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.textContent = '➕';
    addBtn.onclick = () => {
      addNote();
      saveNotes();
    };

    dayDiv.appendChild(notesContainer);
    dayDiv.appendChild(addBtn);
    return dayDiv;
  }

  function renderWeek() {
    weekContainer.innerHTML = '';
    const today = new Date();
    today.setDate(today.getDate() + currentOffset);
    const monday = getMonday(today);

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(monday);
      currentDate.setDate(monday.getDate() + i);
      const currentDateStr = currentDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'numeric' });
      const dayCard = createDayCard(weekDays[i], currentDateStr);
      weekContainer.appendChild(dayCard);
    }
  }

  document.getElementById('prevWeek').addEventListener('click', () => {
    currentOffset -= 7;
    renderWeek();
  });

  document.getElementById('nextWeek').addEventListener('click', () => {
    currentOffset += 7;
    renderWeek();
  });

  renderWeek();

  // ✅ Регистрация Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log('Service Worker зарегистрирован'))
      .catch(err => console.error('Ошибка SW', err));
  }
});