function convertAll() {
    const number = document.getElementById("numberInput").value.trim();
    const base = parseInt(document.getElementById("inputBase").value);

    const binary = document.getElementById("binary");
    const octal = document.getElementById("octal");
    const decimal = document.getElementById("decimal");
    const hex = document.getElementById("hex");

    if (!number) {
        binary.innerText = octal.innerText = decimal.innerText = hex.innerText = "--";
        return;
    }

    if (base < 2 || base > 36) return;

    const decimalValue = parseInt(number, base);

    if (isNaN(decimalValue)) {
        binary.innerText = octal.innerText = decimal.innerText = hex.innerText = "Invalid";
        return;
    }

    [binary, octal, decimal, hex].forEach(el => el.style.opacity = 0);

    setTimeout(() => {
        binary.innerText = decimalValue.toString(2);
        octal.innerText = decimalValue.toString(8);
        decimal.innerText = decimalValue.toString(10);
        hex.innerText = decimalValue.toString(16).toUpperCase();

        [binary, octal, decimal, hex].forEach(el => el.style.opacity = 1);
    }, 200);
}
