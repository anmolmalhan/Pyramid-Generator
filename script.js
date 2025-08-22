function pyramid(char, rows, upsideDown) {
  let lines = [];
  let counts = [];
  for (let i = 0; i < rows; i++) {
    counts.push(2 * i + 1);
  }
  if (upsideDown) {
    counts = counts.reverse();
  }

  for (let i = 0; i < counts.length; i++) {
    let stars = counts[i];
    let spaces = upsideDown ? i : rows - i - 1;
    let line = ' '.repeat(spaces) + char.repeat(stars);
    lines.push(line);
  }

  return '\n' + lines.join('\n') + '\n';
}



console.log(pyramid("o", 4, false));
console.log(pyramid("p", 5, true));