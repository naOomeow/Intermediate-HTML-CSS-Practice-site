const form = document.querySelector("#formMain");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    console.table([...data]);
});