// 🔒 Block access if not logged in
if (localStorage.getItem("isAdmin") !== "true") {
  window.location.href = "login.html";
}

// 🔓 Logout Function
function logout() {
  localStorage.removeItem("isAdmin");
  window.location.href = "login.html";
}

// 🔥 Firebase Initialization
const firebaseConfig = {
  apiKey: "AIzaSyDtLjotseN5VN-RT1t69M5tx_gt0tbl8OI",
  authDomain: "queuecut-21d8b.firebaseapp.com",
  databaseURL: "https://queuecut-21d8b-default-rtdb.firebaseio.com",
  projectId: "queuecut-21d8b",
  storageBucket: "queuecut-21d8b.appspot.com",
  messagingSenderId: "958088588183",
  appId: "1:958088588183:web:cf6f64859ac6eb9aa5f2d2"
};

// ✅ Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database().ref("queue");

// ✅ Initialize EmailJS
emailjs.init("MWe2VxWTRoAUATFHN"); // Replace with your actual public key

// 🔄 Load and Display Queue Items
db.on("value", (snapshot) => {
  const data = snapshot.val();
  const container = document.getElementById("adminContent");
  container.innerHTML = "<h3>Queue Items</h3>";

  if (!data) {
    container.innerHTML += "<p>No items in the queue.</p>";
    return;
  }

  for (let id in data) {
    const item = data[id];

    const div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.margin = "10px";
    div.style.padding = "10px";
    div.innerHTML = `
      <p><strong>Name:</strong> ${item.customerName}</p>
      <p><strong>Item:</strong> ${item.itemName}</p>
      <p><strong>Status:</strong> ${item.status}</p>
      <p><strong>Email:</strong> ${item.email}</p>
      <button onclick="updateStatus('${id}', 'Processing')">Mark as Processing</button>
      <button onclick="updateStatus('${id}', 'Ready')">Mark as Ready</button>
      <button onclick="updateStatus('${id}', 'Completed')">Mark as Completed</button>
    `;
    container.appendChild(div);
  }
});

// 📤 Update status and send email
function updateStatus(itemId, newStatus) {
  const itemRef = firebase.database().ref("queue/" + itemId);

  itemRef.once("value").then(snapshot => {
    const data = snapshot.val();
    if (!data) return;

    itemRef.update({ status: newStatus }).then(() => {
      console.log(`✅ Status updated to ${newStatus}`);

      // EmailJS template parameters
      const templateParams = {
        customer_name: data.customerName,
        item_name: data.itemName,
        status: newStatus,
        time: data.purchaseTime || new Date().toLocaleString(),
        to_email: data.email,
      };

      // Send Email
      emailjs.send("service_y1asupl", "template_1880df7", templateParams)
        .then(response => {
          console.log("✅ Email sent:", response.status);
          alert("Email sent to customer!");
        })
        .catch(error => {
          console.error("❌ Email failed:", error);
          alert("Email sending failed.");
        });
    });
  });
}
