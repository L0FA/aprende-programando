// Texto legible sobre el color de cada lenguaje (el amarillo de JS necesita texto oscuro, el azul de C# blanco).
export function textoSobre(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Contraste contra blanco vs. contra casi negro: gana el mayor
  return (1.05 / (luminancia + 0.05)) >= ((luminancia + 0.05) / 0.06) ? '#ffffff' : '#16181d';
}
