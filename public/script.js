document.getElementById('convertBtn').addEventListener('click', async () => {
    const javaCode = document.getElementById('inputCode').value;
    const outputArea = document.getElementById('outputCode');
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');

    if (!javaCode.trim()) {
        alert("Please paste some Selenium Java code first!");
        return;
    }

    // UI Loading State
    btnText.textContent = "Converting...";
    loader.classList.remove('hidden');
    outputArea.value = "AI is thinking...";

    try {
        const response = await fetch('/api/convert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ javaCode })
        });

        const result = await response.json();

        if (result.success) {
            outputArea.value = result.data;
        } else {
            outputArea.value = `Error: ${result.error}`;
        }

    } catch (error) {
        console.error("Fetch error:", error);
        outputArea.value = "Connection Error to Backend.";
    } finally {
        // Reset UI
        btnText.textContent = "Generic Convert";
        loader.classList.add('hidden');
    }
});

// Copy to Clipboard
document.getElementById('copyBtn').addEventListener('click', () => {
    const outputCode = document.getElementById('outputCode');
    outputCode.select();
    navigator.clipboard.writeText(outputCode.value);
    alert("Copied to clipboard!");
});
