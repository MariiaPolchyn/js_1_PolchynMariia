const input = document.getElementById("pairInput");
const list = document.getElementById("pairList");
const message = document.getElementById("feedbackMsg");

let pairs = ["Hello=World", "Happy=Coding"];

const isCorrect = (text) => /^[A-Za-z0-9]+$/.test(text);
const getPart = (pair, part) => pair.split("=")[part];
const compare = (a, b, part) => getPart(a, part).localeCompare(getPart(b, part));
const removeSpaces = (text) => {
    while (text[0] === " ") {
        text = text.slice(1);
    }
    while (text[text.length - 1] === " ") {
        text = text.slice(0, -1);
    }
    return text;
};

const showList = () => {
    list.innerHTML = "";

    pairs.forEach((pair) => {
        const li = document.createElement("li");
        const label = document.createElement("label");
        const box = document.createElement("input");

        box.type = "checkbox";

        label.appendChild(box);
        label.append(pair);
        li.appendChild(label);
        list.appendChild(li);
    });
};

const addPair = () => {
    const parts = input.value.split("=");

    if (parts.length !== 2) {
        message.textContent = "Write it like this: Name=Value";
        return;
    }

    const name = removeSpaces(parts[0]);
    const value = removeSpaces(parts[1]);

    if (!isCorrect(name) || !isCorrect(value)) {
        message.textContent = "Use only latin letters and numbers";
        return;
    }

    pairs.push(name + "=" + value);
    input.value = "";
    message.textContent = "";
    showList();
};

const sortList = (part) => {
    pairs.sort((a, b) => compare(a, b, part));
    showList();
};

const deletePairs = () => {
    const boxes = list.getElementsByTagName("input");
    pairs = pairs.filter((pair, i) => !boxes[i].checked);
    showList();
};

document.getElementById("button-add").addEventListener("click", addPair);
document.getElementById("delete-button").addEventListener("click", deletePairs);
document.getElementById("sortByName").addEventListener("click", () => sortList(0));
document.getElementById("sortByValue").addEventListener("click", () => sortList(1));

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addPair();
    }
});

showList();
