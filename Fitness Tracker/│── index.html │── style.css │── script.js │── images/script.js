let records = JSON.parse(localStorage.getItem("fitnessRecords")) || [];

let chart;

// Add Record
function addRecord() {

    const date = document.getElementById("date").value;
    const steps = parseInt(document.getElementById("steps").value);
    const exercise = document.getElementById("exercise").value;
    const duration = parseInt(document.getElementById("duration").value);
    const calories = parseInt(document.getElementById("calories").value);

    if (
        date === "" ||
        isNaN(steps) ||
        exercise === "" ||
        isNaN(duration) ||
        isNaN(calories)
    ) {
        alert("Please fill all fields.");
        return;
    }

    records.push({
        date,
        steps,
        exercise,
        duration,
        calories
    });

    saveData();
    clearInputs();
    updateUI();
}

// Save to Local Storage
function saveData() {
    localStorage.setItem("fitnessRecords", JSON.stringify(records));
}

// Clear Inputs
function clearInputs() {

    document.getElementById("date").value = "";
    document.getElementById("steps").value = "";
    document.getElementById("exercise").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";

}

// Update Everything
function updateUI() {

    updateTable();
    updateDashboard();
    updateChart();

}

// Table
function updateTable() {

    const table = document.getElementById("recordTable");

    table.innerHTML = "";

    records.forEach((record, index) => {

        table.innerHTML += `
        <tr>
            <td>${record.date}</td>
            <td>${record.steps}</td>
            <td>${record.exercise}</td>
            <td>${record.duration}</td>
            <td>${record.calories}</td>
            <td>
                <button class="deleteBtn" onclick="deleteRecord(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

// Delete Record
function deleteRecord(index) {

    if (confirm("Delete this record?")) {

        records.splice(index, 1);

        saveData();

        updateUI();

    }

}

// Dashboard
function updateDashboard() {

    let totalSteps = 0;
    let totalCalories = 0;
    let totalMinutes = 0;

    records.forEach(record => {

        totalSteps += record.steps;
        totalCalories += record.calories;
        totalMinutes += record.duration;

    });

    document.getElementById("totalSteps").textContent = totalSteps;
    document.getElementById("totalCalories").textContent = totalCalories;
    document.getElementById("totalMinutes").textContent = totalMinutes + " min";

    // Goal = 10000 Steps
    let percent = Math.min((totalSteps / 10000) * 100, 100);

    document.getElementById("progressBar").style.width = percent + "%";

    document.getElementById("progressText").innerHTML =
        percent.toFixed(1) + "% Completed";

}

// Chart
function updateChart() {

    const labels = records.map(r => r.date);
    const data = records.map(r => r.steps);

    if (chart) {
        chart.destroy();
    }

    const ctx = document.getElementById("chart");

    chart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label: "Daily Steps",

                data: data,

                backgroundColor: "#27ae60"

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: true

                }

            }

        }

    });

}

// Load Saved Data
updateUI();