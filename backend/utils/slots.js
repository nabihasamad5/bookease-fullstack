const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const toTime = (min) =>
  `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

// e.g. 09:00 - 12:00, 60 min => ["09:00","10:00","11:00"]
const generateSlots = (start, end, duration) => {
  const slots = [];
  for (let t = toMinutes(start); t + duration <= toMinutes(end); t += duration) slots.push(toTime(t));
  return slots;
};

const addMinutes = (time, mins) => toTime(toMinutes(time) + mins);

const isValidDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d).getTime());

const pad = (n) => String(n).padStart(2, '0');
const todayStr = () => {
  const n = new Date();
  return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
};
const nowTime = () => {
  const n = new Date();
  return `${pad(n.getHours())}:${pad(n.getMinutes())}`;
};

module.exports = { generateSlots, addMinutes, isValidDate, todayStr, nowTime };
