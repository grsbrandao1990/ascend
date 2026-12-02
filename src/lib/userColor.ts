// Cores de avatar: tons médios da paleta Vila 11, escolhidos para manter
// contraste suficiente com as iniciais em branco.
const AVATAR_COLORS = [
  "#A44941",
  "#4F7482",
  "#76608F",
  "#7A5E27",
  "#5C4B73",
  "#3F6B63",
  "#8C5A3C",
  "#4A5A8A",
  "#9A4F5B",
  "#6B6B3A",
];

export function getUserColor(userId: string): string {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash = (hash * 31 + userId.charCodeAt(i)) & 0xfffffff;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}
