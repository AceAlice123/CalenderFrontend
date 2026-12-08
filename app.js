// Socket.io configuration
// Replace with your deployed Render backend URL or use window.location if hosted together
const BACKEND_URL =
  window.BACKEND_URL || "https://calenderbackend-em69.onrender.com";

// Hard-coded holiday list for 2026 and 2027
const HOLIDAYS = [
  { date: "2026-01-14", name: "Makar Sankranti / Pongal" },
  { date: "2026-01-26", name: "Republic Day" },
  { date: "2026-03-17", name: "Holi" },
  { date: "2026-04-14", name: "Ambedkar Jayanti" },
  { date: "2026-04-14", name: "Tamil New Year" },
  { date: "2026-05-01", name: "Labour Day" },
  { date: "2026-08-15", name: "Independence Day" },
  { date: "2026-08-28", name: "Janmashtami" },
  { date: "2026-09-02", name: "Ganesh Chaturthi" },
  { date: "2026-10-02", name: "Mahatma Gandhi Jayanti" },
  { date: "2026-10-20", name: "Diwali" },
  { date: "2026-11-12", name: "Guru Nanak Jayanti" },
  { date: "2026-12-25", name: "Christmas" },
  { date: "2026-01-04", name: "Sunday" },
  { date: "2026-01-11", name: "Sunday" },
  { date: "2026-01-18", name: "Sunday" },
  { date: "2026-01-25", name: "Sunday" },
  { date: "2026-02-01", name: "Sunday" },
  { date: "2026-02-08", name: "Sunday" },
  { date: "2026-02-15", name: "Sunday" },
  { date: "2026-02-22", name: "Sunday" },
  { date: "2026-03-01", name: "Sunday" },
  { date: "2026-03-08", name: "Sunday" },
  { date: "2026-03-15", name: "Sunday" },
  { date: "2026-03-22", name: "Sunday" },
  { date: "2026-03-29", name: "Sunday" },
  { date: "2026-04-05", name: "Sunday" },
  { date: "2026-04-12", name: "Sunday" },
  { date: "2026-04-19", name: "Sunday" },
  { date: "2026-04-26", name: "Sunday" },
  { date: "2026-05-03", name: "Sunday" },
  { date: "2026-05-10", name: "Sunday" },
  { date: "2026-05-17", name: "Sunday" },
  { date: "2026-05-24", name: "Sunday" },
  { date: "2026-05-31", name: "Sunday" },
  { date: "2026-06-07", name: "Sunday" },
  { date: "2026-06-14", name: "Sunday" },
  { date: "2026-06-21", name: "Sunday" },
  { date: "2026-06-28", name: "Sunday" },
  { date: "2026-07-05", name: "Sunday" },
  { date: "2026-07-12", name: "Sunday" },
  { date: "2026-07-19", name: "Sunday" },
  { date: "2026-07-26", name: "Sunday" },
  { date: "2026-08-02", name: "Sunday" },
  { date: "2026-08-09", name: "Sunday" },
  { date: "2026-08-16", name: "Sunday" },
  { date: "2026-08-23", name: "Sunday" },
  { date: "2026-08-30", name: "Sunday" },
  { date: "2026-09-06", name: "Sunday" },
  { date: "2026-09-13", name: "Sunday" },
  { date: "2026-09-20", name: "Sunday" },
  { date: "2026-09-27", name: "Sunday" },
  { date: "2026-10-04", name: "Sunday" },
  { date: "2026-10-11", name: "Sunday" },
  { date: "2026-10-18", name: "Sunday" },
  { date: "2026-10-25", name: "Sunday" },
  { date: "2026-11-01", name: "Sunday" },
  { date: "2026-11-08", name: "Sunday" },
  { date: "2026-11-15", name: "Sunday" },
  { date: "2026-11-22", name: "Sunday" },
  { date: "2026-11-29", name: "Sunday" },
  { date: "2026-12-06", name: "Sunday" },
  { date: "2026-12-13", name: "Sunday" },
  { date: "2026-12-20", name: "Sunday" },
  { date: "2026-12-27", name: "Sunday" },
  { date: "2027-01-26", name: "Republic Day" },
  { date: "2027-03-10", name: "Id-ul-Fitr" },
  { date: "2027-03-23", name: "Holi" },
  { date: "2027-03-26", name: "Good Friday" },
  { date: "2027-04-15", name: "Ram Navami" },
  { date: "2027-04-19", name: "Mahavir Jayanti" },
  { date: "2027-05-17", name: "Id-ul-Zuha (Bakrid)" },
  { date: "2027-05-20", name: "Buddha Purnima" },
  { date: "2027-06-16", name: "Muharram" },
  { date: "2027-08-15", name: "Independence Day" },
  { date: "2027-08-15", name: "Milad-un-Nabi / Id-e-Milad" },
  { date: "2027-08-25", name: "Janmashtami (Vaishnav)" },
  { date: "2027-10-02", name: "Mahatma Gandhi Jayanti" },
  { date: "2027-10-09", name: "Dussehra (Vijaya Dashami)" },
  { date: "2027-10-29", name: "Diwali (Deepavali)" },
  { date: "2027-11-14", name: "Guru Nanak Jayanti" },
  { date: "2027-12-25", name: "Christmas Day" },
  { date: "2027-01-03", name: "Sunday" },
  { date: "2027-01-10", name: "Sunday" },
  { date: "2027-01-17", name: "Sunday" },
  { date: "2027-01-24", name: "Sunday" },
  { date: "2027-01-31", name: "Sunday" },
  { date: "2027-02-07", name: "Sunday" },
  { date: "2027-02-14", name: "Sunday" },
  { date: "2027-02-21", name: "Sunday" },
  { date: "2027-02-28", name: "Sunday" },
  { date: "2027-03-07", name: "Sunday" },
  { date: "2027-03-14", name: "Sunday" },
  { date: "2027-03-21", name: "Sunday" },
  { date: "2027-03-28", name: "Sunday" },
  { date: "2027-04-04", name: "Sunday" },
  { date: "2027-04-11", name: "Sunday" },
  { date: "2027-04-18", name: "Sunday" },
  { date: "2027-04-25", name: "Sunday" },
  { date: "2027-05-02", name: "Sunday" },
  { date: "2027-05-09", name: "Sunday" },
  { date: "2027-05-16", name: "Sunday" },
  { date: "2027-05-23", name: "Sunday" },
  { date: "2027-05-30", name: "Sunday" },
  { date: "2027-06-06", name: "Sunday" },
  { date: "2027-06-13", name: "Sunday" },
  { date: "2027-06-20", name: "Sunday" },
  { date: "2027-06-27", name: "Sunday" },
  { date: "2027-07-04", name: "Sunday" },
  { date: "2027-07-11", name: "Sunday" },
  { date: "2027-07-18", name: "Sunday" },
  { date: "2027-07-25", name: "Sunday" },
  { date: "2027-08-01", name: "Sunday" },
  { date: "2027-08-08", name: "Sunday" },
  { date: "2027-08-15", name: "Sunday" },
  { date: "2027-08-22", name: "Sunday" },
  { date: "2027-08-29", name: "Sunday" },
  { date: "2027-09-05", name: "Sunday" },
  { date: "2027-09-12", name: "Sunday" },
  { date: "2027-09-19", name: "Sunday" },
  { date: "2027-09-26", name: "Sunday" },
  { date: "2027-10-03", name: "Sunday" },
  { date: "2027-10-10", name: "Sunday" },
  { date: "2027-10-17", name: "Sunday" },
  { date: "2027-10-24", name: "Sunday" },
  { date: "2027-11-07", name: "Sunday" },
  { date: "2027-11-14", name: "Sunday" },
  { date: "2027-11-21", name: "Sunday" },
  { date: "2027-11-28", name: "Sunday" },
  { date: "2027-12-05", name: "Sunday" },
  { date: "2027-12-12", name: "Sunday" },
  { date: "2027-12-19", name: "Sunday" },
  { date: "2027-12-26", name: "Sunday" },
];

// Map of date -> array of holiday names
const holidayMap = {};
HOLIDAYS.forEach((h) => {
  if (!holidayMap[h.date]) {
    holidayMap[h.date] = [];
  }
  if (!holidayMap[h.date].includes(h.name)) {
    holidayMap[h.date].push(h.name);
  }
});

// Helper: Format Date to YYYY-MM-DD
function formatDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return formatDate(dt);
}

// Compute streak crowns for holidays
function computeHolidayCrowns() {
  const crowns = {};
  for (const dateStr of Object.keys(holidayMap)) {
    let count = 1;
    let cur = addDays(dateStr, -1);
    while (holidayMap[cur]) {
      count++;
      cur = addDays(cur, -1);
    }
    cur = addDays(dateStr, 1);
    while (holidayMap[cur]) {
      count++;
      cur = addDays(cur, 1);
    }
    crowns[dateStr] = count;
  }
  return crowns;
}

const HOLIDAY_CROWNS = computeHolidayCrowns();

// App State
let socket = null;
let currentRoomId = null;
let currentUserName = null;
let calendarData = {};
let selectedDates = new Set();
let isMouseDown = false;
let dragStartIndex = null;
let allActiveDates = []; // List of all valid dates in order for range drag

// Today's date (dates strictly before today are disabled)
const todayStr = formatDate(new Date());

// DOM Elements
const setupScreen = document.getElementById("setupScreen");
const calendarScreen = document.getElementById("calendarScreen");
const usernameInput = document.getElementById("usernameInput");
const passkeyInput = document.getElementById("passkeyInput");
const roomIdInput = document.getElementById("roomIdInput");
const btnCreateRoom = document.getElementById("btnCreateRoom");
const btnJoinRoom = document.getElementById("btnJoinRoom");
const setupError = document.getElementById("setupError");

const displayRoomId = document.getElementById("displayRoomId");
const displayUsername = document.getElementById("displayUsername");
const btnCopyRoom = document.getElementById("btnCopyRoom");
const btnLogout = document.getElementById("btnLogout");
const selectedCount = document.getElementById("selectedCount");
const calendarContainer = document.getElementById("calendarContainer");

const sidePanel = document.getElementById("sidePanel");
const sidePanelClose = document.getElementById("sidePanelClose");
const panelDateTitle = document.getElementById("panelDateTitle");
const panelHolidaySection = document.getElementById("panelHolidaySection");
const panelHolidayName = document.getElementById("panelHolidayName");
const panelRedUsers = document.getElementById("panelRedUsers");
const panelBlueUsers = document.getElementById("panelBlueUsers");
const panelGreenUsers = document.getElementById("panelGreenUsers");

// Helper to generate 8-char random alphanumeric room ID
function generateRoomId() {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let res = "";
  for (let i = 0; i < 8; i++) {
    res += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return res;
}

function showError(msg) {
  setupError.textContent = msg;
  setupError.classList.remove("hidden");
}

function clearError() {
  setupError.textContent = "";
  setupError.classList.add("hidden");
}

function setCookie(name, value, hours) {
  const expires = new Date(Date.now() + hours * 60 * 60 * 1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getCookie(name) {
  const match = document.cookie.match(
    new RegExp("(?:^|; )" + name + "=([^;]*)"),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

function clearAuthCookies() {
  deleteCookie("crown_token");
  deleteCookie("crown_room");
  deleteCookie("crown_user");
}

function connectWithToken(roomId, userName, token) {
  if (socket) {
    socket.disconnect();
  }

  socket = io(BACKEND_URL, {
    auth: { token },
  });

  socket.on("connect_error", (err) => {
    clearAuthCookies();
    showError(
      err.message === "Unauthorized"
        ? "Unauthorized: invalid or expired token."
        : "Connection failed.",
    );
  });

  socket.on("update", ({ dates }) => {
    Object.keys(dates).forEach((dateStr) => {
      calendarData[dateStr] = dates[dateStr];
      updateDayCellDOM(dateStr);
    });
    if (sidePanel.dataset.activeDate) {
      openSidePanel(sidePanel.dataset.activeDate);
    }
  });

  socket.emit("join", { roomId, userName }, (response) => {
    if (response && response.success) {
      currentRoomId = roomId;
      currentUserName = userName;
      calendarData = response.roomState.days;
      setCookie("crown_token", token, 3);
      setCookie("crown_room", roomId, 3);
      setCookie("crown_user", userName, 3);
      showCalendarScreen();
    } else {
      clearAuthCookies();
      const errMsg =
        response && response.error ? response.error : "Failed to join room";
      showError(errMsg);
      if (errMsg.includes("Not authorized")) {
        alert(errMsg);
      }
    }
  });
}

// Connect and Join Room
async function joinRoom(roomId, userName, passkey) {
  clearError();
  if (!userName) {
    showError("Username is required.");
    return;
  }
  if (!passkey) {
    showError("Passkey is required.");
    return;
  }
  if (!roomId) {
    showError("Room ID is required.");
    return;
  }

  let token;
  try {
    const authRes = await fetch(`${BACKEND_URL}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passkey }),
    });
    const authData = await authRes.json();
    if (!authRes.ok || !authData.success || !authData.token) {
      showError(authData.error || "Invalid passkey.");
      return;
    }
    token = authData.token;
  } catch (err) {
    showError("Could not reach authentication server.");
    return;
  }

  connectWithToken(roomId, userName, token);
}

function initLocalCalendarData() {
  const start = new Date(2026, 0, 1);
  const end = new Date(2027, 11, 31);
  const cur = new Date(start);

  while (cur <= end) {
    const dStr = formatDate(cur);
    const isHoliday = !!holidayMap[dStr];
    calendarData[dStr] = {
      color: isHoliday ? "gold" : "green",
      isHoliday,
      holidayNames: isHoliday ? holidayMap[dStr] : [],
      crowns: isHoliday ? HOLIDAY_CROWNS[dStr] || 1 : 0,
      markedBy: { red: [], blue: [], green: [] },
    };
    cur.setDate(cur.getDate() + 1);
  }
}

function showCalendarScreen() {
  setupScreen.classList.add("hidden");
  calendarScreen.classList.remove("hidden");

  displayRoomId.textContent = currentRoomId;
  displayUsername.textContent = currentUserName;

  renderCalendar();
}

// Render Calendar Grid for 2026 and 2027
function renderCalendar() {
  calendarContainer.innerHTML = "";
  allActiveDates = [];

  const years = [2026, 2027];
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayHeaders = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  years.forEach((year) => {
    const yearSection = document.createElement("div");
    yearSection.className = "calendar-year-section";

    const yearTitle = document.createElement("h2");
    yearTitle.className = "year-title";
    yearTitle.textContent = `${year} Calendar`;
    yearSection.appendChild(yearTitle);

    const yearGrid = document.createElement("div");
    yearGrid.className = "year-grid";

    for (let month = 0; month < 12; month++) {
      const monthCard = document.createElement("div");
      monthCard.className = "month-card";

      const monthHeader = document.createElement("div");
      monthHeader.className = "month-header";

      const monthName = document.createElement("span");
      monthName.className = "month-name";
      monthName.textContent = `${monthNames[month]} ${year}`;

      const btnSelectMonth = document.createElement("button");
      btnSelectMonth.className = "btn-select-month";
      btnSelectMonth.textContent = "Select Whole Month";
      btnSelectMonth.addEventListener("click", (e) => {
        e.stopPropagation();
        selectMonth(year, month);
      });

      monthHeader.appendChild(monthName);
      monthHeader.appendChild(btnSelectMonth);
      monthCard.appendChild(monthHeader);

      // Weekday headers
      const weekdaysGrid = document.createElement("div");
      weekdaysGrid.className = "weekdays-grid";
      dayHeaders.forEach((dh) => {
        const dSpan = document.createElement("span");
        dSpan.textContent = dh;
        weekdaysGrid.appendChild(dSpan);
      });
      monthCard.appendChild(weekdaysGrid);

      // Days grid
      const daysGrid = document.createElement("div");
      daysGrid.className = "days-grid";

      const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sunday
      const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

      // Empty leading days
      for (let i = 0; i < firstDayOfMonth; i++) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "day-cell empty";
        daysGrid.appendChild(emptyCell);
      }

      // Day cells
      for (let day = 1; day <= totalDaysInMonth; day++) {
        const dateObj = new Date(year, month, day);
        const dateStr = formatDate(dateObj);
        const isSunday = dateObj.getDay() === 0;
        const isDisabled = dateStr < todayStr;

        const cell = document.createElement("div");
        cell.className = "day-cell";
        cell.id = `cell-${dateStr}`;
        cell.dataset.date = dateStr;

        if (isSunday) {
          cell.classList.add("is-sunday");
        }

        if (isDisabled) {
          cell.classList.add("disabled");
        } else {
          allActiveDates.push(dateStr);
        }

        const dateNum = document.createElement("span");
        dateNum.className = "day-number";
        dateNum.textContent = day;
        cell.appendChild(dateNum);

        const crownsSpan = document.createElement("span");
        crownsSpan.className = "crowns-container";
        crownsSpan.id = `crowns-${dateStr}`;
        cell.appendChild(crownsSpan);

        attachCellEvents(cell, dateStr, isDisabled);
        daysGrid.appendChild(cell);
      }

      monthCard.appendChild(daysGrid);
      yearGrid.appendChild(monthCard);
    }

    yearSection.appendChild(yearGrid);
    calendarContainer.appendChild(yearSection);
  });

  // Apply colors and crowns from calendarData
  Object.keys(calendarData).forEach((dateStr) => {
    updateDayCellDOM(dateStr);
  });
}

function updateDayCellDOM(dateStr) {
  const cell = document.getElementById(`cell-${dateStr}`);
  if (!cell) return;

  const data = calendarData[dateStr] || {
    color: holidayMap[dateStr] ? "gold" : "green",
    isHoliday: !!holidayMap[dateStr],
    crowns: holidayMap[dateStr] ? HOLIDAY_CROWNS[dateStr] || 1 : 0,
  };

  cell.classList.remove("color-green", "color-red", "color-blue", "color-gold");
  if (data.color) {
    cell.classList.add(`color-${data.color}`);
  }

  const crownsSpan = document.getElementById(`crowns-${dateStr}`);
  if (crownsSpan) {
    if (data.isHoliday && data.crowns > 0) {
      crownsSpan.textContent = "👑".repeat(data.crowns);
    } else {
      crownsSpan.textContent = "";
    }
  }
}

// Selection & Mouse Drag Handling
function attachCellEvents(cell, dateStr, isDisabled) {
  cell.addEventListener("mousedown", (e) => {
    if (isDisabled) return;
    isMouseDown = true;
    dragStartIndex = allActiveDates.indexOf(dateStr);

    if (e.ctrlKey || e.metaKey) {
      // Toggle individual selection with Ctrl
      if (selectedDates.has(dateStr)) {
        selectedDates.delete(dateStr);
      } else {
        selectedDates.add(dateStr);
      }
    } else {
      // Start range selection
      selectedDates.clear();
      selectedDates.add(dateStr);
    }
    updateSelectionDOM();
  });

  cell.addEventListener("mouseenter", () => {
    if (!isMouseDown || isDisabled || dragStartIndex === null) return;
    const curIndex = allActiveDates.indexOf(dateStr);
    if (curIndex === -1) return;

    const minIdx = Math.min(dragStartIndex, curIndex);
    const maxIdx = Math.max(dragStartIndex, curIndex);

    selectedDates.clear();
    for (let i = minIdx; i <= maxIdx; i++) {
      selectedDates.add(allActiveDates[i]);
    }
    updateSelectionDOM();
  });

  cell.addEventListener("click", (e) => {
    openSidePanel(dateStr);
  });
}

window.addEventListener("mouseup", () => {
  isMouseDown = false;
  dragStartIndex = null;
});

function updateSelectionDOM() {
  document.querySelectorAll(".day-cell.selected").forEach((el) => {
    if (!selectedDates.has(el.dataset.date)) {
      el.classList.remove("selected");
    }
  });

  selectedDates.forEach((dateStr) => {
    const el = document.getElementById(`cell-${dateStr}`);
    if (el) el.classList.add("selected");
  });

  selectedCount.textContent = `${selectedDates.size} selected`;
}

// Select whole month
function selectMonth(year, month) {
  const totalDays = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= totalDays; day++) {
    const dStr = formatDate(new Date(year, month, day));
    if (dStr >= todayStr) {
      selectedDates.add(dStr);
    }
  }
  updateSelectionDOM();
}

// Color Change Actions
function applyColorToSelection(color) {
  if (selectedDates.size === 0) return;

  const datesToChange = Array.from(selectedDates);

  // Update locally immediately
  datesToChange.forEach((dateStr) => {
    let dayData = calendarData[dateStr];
    if (!dayData) {
      const isHoliday = !!holidayMap[dateStr];
      dayData = {
        color: isHoliday ? "gold" : "green",
        isHoliday,
        holidayNames: isHoliday ? holidayMap[dateStr] : [],
        crowns: isHoliday ? HOLIDAY_CROWNS[dateStr] || 1 : 0,
        markedBy: { red: [], blue: [], green: [] },
      };
      calendarData[dateStr] = dayData;
    }
    dayData.color = color;
    ["red", "blue", "green"].forEach((c) => {
      dayData.markedBy[c] = dayData.markedBy[c].filter(
        (u) => u !== currentUserName,
      );
    });
    if (!dayData.markedBy[color].includes(currentUserName)) {
      dayData.markedBy[color].push(currentUserName);
    }
    updateDayCellDOM(dateStr);
  });

  if (
    sidePanel.dataset.activeDate &&
    selectedDates.has(sidePanel.dataset.activeDate)
  ) {
    openSidePanel(sidePanel.dataset.activeDate);
  }

  // Emit over socket
  if (socket && socket.connected) {
    socket.emit("mark", {
      roomId: currentRoomId,
      dates: datesToChange,
      color,
      userName: currentUserName,
    });
  }
}

// Side Panel Display
function openSidePanel(dateStr) {
  sidePanel.dataset.activeDate = dateStr;
  panelDateTitle.textContent = dateStr;

  const data = calendarData[dateStr] || {
    isHoliday: !!holidayMap[dateStr],
    holidayNames: holidayMap[dateStr] || [],
    markedBy: { red: [], blue: [], green: [] },
  };

  const isHoliday = data.isHoliday || !!holidayMap[dateStr];
  const hNames =
    data.holidayNames && data.holidayNames.length
      ? data.holidayNames
      : holidayMap[dateStr] || [];

  if (isHoliday && hNames.length > 0) {
    panelHolidaySection.classList.remove("hidden");
    panelHolidayName.textContent = hNames.join(", ");
  } else {
    panelHolidaySection.classList.add("hidden");
  }

  const markedBy = data.markedBy || { red: [], blue: [], green: [] };

  renderUserTags(panelRedUsers, markedBy.red || [], "tag-red");
  renderUserTags(panelBlueUsers, markedBy.blue || [], "tag-blue");
  renderUserTags(panelGreenUsers, markedBy.green || [], "tag-green");

  sidePanel.classList.add("open");
}

function renderUserTags(container, users, tagClass) {
  container.innerHTML = "";
  if (users.length === 0) {
    const emptySpan = document.createElement("span");
    emptySpan.className = "empty-users";
    emptySpan.textContent = "None";
    container.appendChild(emptySpan);
  } else {
    users.forEach((user) => {
      const tag = document.createElement("span");
      tag.className = `user-tag ${tagClass}`;
      tag.textContent = user;
      container.appendChild(tag);
    });
  }
}

sidePanelClose.addEventListener("click", () => {
  sidePanel.classList.remove("open");
  delete sidePanel.dataset.activeDate;
});

// Event Listeners for Setup Screen
btnCreateRoom.addEventListener("click", () => {
  const userName = usernameInput.value.trim();
  const passkey = passkeyInput.value;
  if (!userName) {
    showError("Please enter a username.");
    return;
  }
  if (!passkey) {
    showError("Please enter the passkey.");
    return;
  }
  const customRoomId = roomIdInput.value.trim();
  const newRoomId = customRoomId || generateRoomId();
  joinRoom(newRoomId, userName, passkey);
});

btnJoinRoom.addEventListener("click", () => {
  const userName = usernameInput.value.trim();
  const passkey = passkeyInput.value;
  const roomId = roomIdInput.value.trim();
  if (!userName) {
    showError("Please enter a username.");
    return;
  }
  if (!passkey) {
    showError("Please enter the passkey.");
    return;
  }
  if (!roomId) {
    showError("Please enter a Room ID.");
    return;
  }
  joinRoom(roomId, userName, passkey);
});

// Copy Room ID Button
btnCopyRoom.addEventListener("click", () => {
  if (navigator.clipboard && currentRoomId) {
    navigator.clipboard.writeText(currentRoomId).then(() => {
      const orig = btnCopyRoom.textContent;
      btnCopyRoom.textContent = "Copied!";
      setTimeout(() => (btnCopyRoom.textContent = orig), 1500);
    });
  }
});

// Color Buttons
document.querySelectorAll(".color-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const color = btn.dataset.color;
    applyColorToSelection(color);
  });
});

// Logout Button
btnLogout.addEventListener("click", () => {
  clearAuthCookies();
  if (socket) {
    socket.disconnect();
    socket = null;
  }
  currentRoomId = null;
  currentUserName = null;
  selectedDates.clear();
  sidePanel.classList.remove("open");
  calendarScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
});

// Auto-login from cookies on page load
const savedToken = getCookie("crown_token");
const savedRoom = getCookie("crown_room");
const savedUser = getCookie("crown_user");
if (savedToken && savedRoom && savedUser) {
  connectWithToken(savedRoom, savedUser, savedToken);
}
