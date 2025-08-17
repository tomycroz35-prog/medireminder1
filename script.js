document.addEventListener('deviceready', initApp, false);

let reminders = [];

function initApp() {
  console.log("📱 التطبيق جاهز");

  cordova.plugins.notification.local.requestPermission(function (granted) {
    console.log("🔔 صلاحية الإشعارات:", granted);
  });
}

function addReminder() {
  const medicine = document.getElementById("medicine").value;
  const time = document.getElementById("time").value;

  if (!medicine || !time) {
    alert("⚠️ من فضلك ادخل اسم الدواء والوقت!");
    return;
  }

  const now = new Date();
  const reminderTime = new Date();
  const [hours, minutes] = time.split(":");
  reminderTime.setHours(hours, minutes, 0, 0);

  if (reminderTime < now) {
    reminderTime.setDate(reminderTime.getDate() + 1);
  }

  const reminderId = reminders.length + 1;
  reminders.push({ id: reminderId, medicine, reminderTime });

  // جدولة الإشعار المحلي
  cordova.plugins.notification.local.schedule({
    id: reminderId,
    title: "💊 تذكير الدواء",
    text: `حان وقت أخذ الدواء: ${medicine}`,
    trigger: { at: reminderTime },
    foreground: true
  });

  renderReminders();
}

function renderReminders() {
  const list = document.getElementById("medicine-list");
  list.innerHTML = "";

  reminders.forEach((reminder) => {
    const item = document.createElement("div");
    item.className = "medicine-item";
    item.innerHTML = `
      <div class="medicine-name">💊 ${reminder.medicine}</div>
      <div class="countdown">⏰ ${reminder.reminderTime.toLocaleTimeString()}</div>
    `;
    list.appendChild(item);
  });
}
