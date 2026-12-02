const hamburger = document.querySelector(`#menuHamburger`);
const root = document.querySelector(`html`);

const themes = [`mocha`, `latte`, `frappe`, `macchiato`]
let counter = 0;

hamburger.addEventListener(`click`, () => {
    counter++;
    if (counter >= themes.length) {
        counter = 0;
    }
    const currentTheme = themes[counter];
    root.classList.remove(...themes);
    root.classList.add(currentTheme);
    console.log(counter);
});

const profile = querySelector(`#profile`);