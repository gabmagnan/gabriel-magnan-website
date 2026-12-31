// Shows text with **bold** parts, so the content files stay plain strings.
export function Rich({ text }: { text: string }) {
  return text
    .split('**')
    .map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}
