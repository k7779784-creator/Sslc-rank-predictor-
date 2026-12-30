
function calculate() {
    let total = 0;

    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById("m" + i);
        const mark = input.value;

        if (mark.trim() === "" || Number(mark) < 0 || Number(mark) > 100) {
            document.getElementById("result").innerText =
                "Please enter valid marks between 0 and 100.";
            return;
        }

        total += Number(mark);
    }

    const percentage = (total / 600) * 100;

    document.getElementById("result").innerText =
        "Total Marks: " + total + "/600" +
        " | Percentage: " + percentage.toFixed(2) + "%";
}function clearCalculator() {
    for (let i = 1; i <= 6; i++) {
        document.getElementById("m" + i).value = "";
    }

    document.getElementById("result").innerText = "";
}

