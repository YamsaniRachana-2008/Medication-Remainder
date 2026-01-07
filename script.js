function addMedicine() {
    const name = document.getElementById("medicineName").value.trim();
    const time = document.getElementById("medicineTime").value;

    if (name === "" || time === "") {
        alert("Please enter medicine name and time");
        return;
    }

    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = `${name} at ${time}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    checkbox.addEventListener("change", () => {
        text.classList.toggle("taken");
    });

    li.appendChild(text);
    li.appendChild(checkbox);

    document.getElementById("medicineList").appendChild(li);

    scheduleReminder(name, time);

    document.getElementById("medicineName").value = "";
    document.getElementById("medicineTime").value = "";
}

function scheduleReminder(name, time) {
    const now = new Date();
    const reminderTime = new Date();

    const [hours, minutes] = time.split(":");
    reminderTime.setHours(hours, minutes, 0, 0);

    let delay = reminderTime - now;

    if (delay < 0) {
        delay += 24 * 60 * 60 * 1000;
    }

    setTimeout(() => {
        alert(`⏰ Time to take your medicine: ${name}`);
    }, delay);
}