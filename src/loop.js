const main = document.getElementById("main");

export const loop = (text, times) => {
  for (let i = 0; i < times; i++) {
    const heading = document.createElement("h1");
    heading.classList.add(`h1-${i}`);
    heading.textContent = text(i);
    main.append(heading);
  }
};
