const html5QrCode = new Html5Qrcode("reader");

Html5Qrcode.getCameras().then(cameras => {
  if (cameras && cameras.length) {
    html5QrCode.start(
      cameras[0].id,
      { fps: 10, qrbox: 250 },
      decodedText => {
        html5QrCode.pause();
        // Check if scanned text is a URL with ID
        if (decodedText.includes("verify.html?id=")) {
          const url = new URL(decodedText);
          const id = url.searchParams.get("id");
          fetchItemData(id);
        } else {
          showError("Invalid QR format.");
        }
        setTimeout(() => html5QrCode.resume(), 3000);
      },
      error => {}
    );
  }
});

function fetchItemData(id) {
  const container = document.getElementById("output");
  container.innerHTML = "<p>Loading...</p>";

  const dbUrl = `https://queuecut-21d8b-default-rtdb.firebaseio.com/queue/${id}.json`;

  fetch(dbUrl)
    .then(response => response.json())
    .then(data => {
      if (!data || Object.keys(data).length === 0) {
        container.innerHTML = "<p class='text-red-600'>Item not found in database.</p>";
      } else {
        container.innerHTML = `
          <h2 class="font-bold mb-2">Item Details</h2>
          <p><strong>Customer:</strong> ${data.customerName}</p>
          <p><strong>Item:</strong> ${data.itemName}</p>
          <p><strong>Purchase Time:</strong> ${data.purchaseTime}</p>
          <p><strong>Status:</strong> ${data.status}</p>
        `;
      }
    })
    .catch(error => {
      console.error("Error fetching data:", error);
      container.innerHTML = "<p class='text-red-600'>Error fetching item.</p>";
    });
}

function showError(msg) {
  const container = document.getElementById("output");
  container.innerHTML = `<p class="text-red-600">${msg}</p>`;
}
