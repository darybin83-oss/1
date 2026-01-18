const timeEl = document.querySelector("#current-time");
const dateEl = document.querySelector("#current-date");
const batteryLevelBar = document.querySelector("#battery-level-bar");
const stepsEl = document.querySelector("#steps");
const sleepEl = document.querySelector("#sleep");
const weatherEl = document.querySelector("#weather");
const weatherDetailsEl = document.querySelector("#weather-details");
const focusEl = document.querySelector("#focus");
const goalProgress = document.querySelector("#goal-progress");
const goalProgressBar = document.querySelector("#goal-progress-bar");
const networkStatus = document.querySelector("#network-status");
const networkPill = document.querySelector("#network-pill");
const reminderList = document.querySelector("#reminder-list");
const addReminder = document.querySelector("#add-reminder");

const metrics = {
  steps: 8420,
  sleepHours: 7,
  sleepMinutes: 20,
  weatherTemp: 22,
  weatherText: "Ясно, лёгкий ветер",
  focus: 3,
  battery: 76,
  goalProgress: 68,
  reminders: [
    "Созвон с командой — 14:30",
    "Прогулка — 18:00",
    "Пить воду — каждый час",
  ],
};

const formatTwoDigits = (value) => value.toString().padStart(2, "0");

const updateTime = () => {
  const now = new Date();
  const hours = formatTwoDigits(now.getHours());
  const minutes = formatTwoDigits(now.getMinutes());

  timeEl.textContent = `${hours}:${minutes}`;
  dateEl.textContent = now.toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
};

const updateMetrics = () => {
  stepsEl.textContent = metrics.steps.toLocaleString("ru-RU");
  sleepEl.textContent = `${metrics.sleepHours}ч ${metrics.sleepMinutes}м`;
  weatherEl.textContent = `${metrics.weatherTemp}°C`;
  weatherDetailsEl.textContent = metrics.weatherText;
  focusEl.textContent = metrics.focus;
  batteryLevelBar.style.width = `${metrics.battery}%`;
  goalProgress.textContent = `${metrics.goalProgress}%`;
  goalProgressBar.style.width = `${metrics.goalProgress}%`;
};

const updateNetworkStatus = () => {
  const online = navigator.onLine;
  networkStatus.textContent = online ? "Онлайн" : "Офлайн";
  networkPill.style.color = online ? "var(--success)" : "var(--warning)";
  networkPill.style.background = online
    ? "rgba(59, 217, 138, 0.2)"
    : "rgba(243, 185, 79, 0.2)";
};

const renderReminders = () => {
  reminderList.innerHTML = "";
  metrics.reminders.forEach((item) => {
    const li = document.createElement("li");
    li.className = "reminders__item";
    li.textContent = item;
    reminderList.appendChild(li);
  });
};

const toggles = document.querySelectorAll("[data-toggle]");

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("toggle--active");
  });
});

addReminder.addEventListener("click", () => {
  const nextIndex = metrics.reminders.length + 1;
  metrics.reminders.unshift(`Новая задача №${nextIndex} — 20:00`);
  renderReminders();
});

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);

updateTime();
updateMetrics();
updateNetworkStatus();
renderReminders();
setInterval(updateTime, 1000 * 30);
