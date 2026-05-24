    let count = 0;
        let display = document.getElementById("counter-display")
        let btnAdd = document.getElementById("btn-add")
        let btnRemove = document.getElementById("btn-remove")
        let btnReset = document.getElementById("btn-reset")
        function updateDisplay() {
            display.textContent = count;
        }
        btnAdd.addEventListener("click", () => {
            count++;
            updateDisplay()
        })
        btnRemove.addEventListener("click", () => {
            if (count > 0) {
                count--;
                updateDisplay()
            }
        })
        btnReset.addEventListener("click", () => {
            count = 0
            updateDisplay()
        })