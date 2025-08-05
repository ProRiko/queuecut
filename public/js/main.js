const cart = [];
const prices = {
  '8901058811234': { name: 'Maggi Noodles', price: 15 },
  '8901491501001': { name: 'Amul Milk 500ml', price: 30 },
  '8901725123456': { name: 'Dove Soap', price: 40 },
};

function updateCart() {
  const list = document.getElementById('cart-items');
  const total = document.getElementById('total');
  list.innerHTML = '';
  let sum = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    list.appendChild(li);
    sum += item.price;
  });
  total.textContent = sum;
}

function addToCart(barcode) {
  if (prices[barcode]) {
    cart.push(prices[barcode]);
    updateCart();
  } else {
    alert('Item not found in database.');
  }
}

function generateQR(data) {
  document.getElementById('qrcode').innerHTML = '';
  QRCode.toCanvas(document.getElementById('qrcode'), JSON.stringify(data), error => {
    if (error) console.error(error);
  });
}

document.getElementById('pay-btn').addEventListener('click', () => {
  if (cart.length === 0) return alert('Cart is empty!');
  generateQR({ cart });
});

const html5QrCode = new Html5Qrcode("reader");
Html5Qrcode.getCameras().then(cameras => {
  if (cameras && cameras.length) {
    html5QrCode.start(
      cameras[0].id,
      { fps: 10, qrbox: 250 },
      barcode => {
        html5QrCode.pause();
        addToCart(barcode);
        setTimeout(() => html5QrCode.resume(), 1500);
      },
      error => {}
    );
  }
});
