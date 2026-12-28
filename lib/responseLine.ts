export function getNorwegianResponseLine(date = new Date()) {
  const day = date.getDay();
  const hour = date.getHours();
  const isWeekend = day === 0 || day === 6;
  const isBusinessHours = hour >= 8 && hour < 17;

  if (!isWeekend && isBusinessHours) return "Raskt svar i dag";
  return "Svar neste arbeidsdag";
}
