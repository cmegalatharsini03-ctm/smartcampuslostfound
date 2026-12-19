const form = document.getElementById("itemForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, select, textarea");

    const name = inputs[0].value;
    const type = inputs[1].value;
    const location = inputs[2].value;
    const description = inputs[3].value;

    const item = document.createElement("div");
    item.innerHTML = `
        <h3>${name}</h3>
        <p>Type: ${type}</p>
        <p>Location: ${location}</p>
        <p>${description}</p>
    `;

    if (type === "Lost") {
        document.getElementById("lostItems").appendChild(item);
    } else {
        document.getElementById("foundItems").appendChild(item);
    }

    alert("Item reported successfully!");
    form.reset();
});
function searchItems() {
    let value = document.getElementById("searchInput").value.toLowerCase();

    let items = document.querySelectorAll("#lostItems div, #foundItems div");

    items.forEach(function(item) {
        if (item.innerText.toLowerCase().includes(value)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}