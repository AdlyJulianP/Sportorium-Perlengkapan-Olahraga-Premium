const produk = [
    { id: 1, nama: "Adidas Adizero 4", harga: 1299000, img: "./img/adizero 4.jpg", kategori: "Sepatu", ukuran: "40 - 44", rating: 5, review: 156 },
    { id: 2, nama: "Nike Alphafly 3", harga: 1499000, img: "./img/alphafly 3.jpg", kategori: "Sepatu", ukuran: "38 - 43", rating: 5, review: 142 },
    { id: 3, nama: "Dumbbells Adjustable 20kg", harga: 899000, img: "./img/dumbell.jpg", kategori: "Beban", ukuran: "20kg", rating: 4, review: 98 },
    { id: 4, nama: "Yoga Mat Premium", harga: 1099000, img: "./img/yoga mat.jpg", kategori: "Yoga", ukuran: "173x61cm", rating: 5, review: 124 },
    { id: 5, nama: "Basketball Official Size 7", harga: 1199000, img: "./img/basket7.jpg", kategori: "Bola", ukuran: "Size 7", rating: 4, review: 87 },
    { id: 6, nama: "Tenis Raket Carbon", harga: 1399000, img: "./img/carbon tennis.jpg", kategori: "Raket", ukuran: "27 inch", rating: 5, review: 145 },
    { id: 7, nama: "Swimming Goggles UV", harga: 799000, img: "./img/swiming glass.jpg", kategori: "Renang", ukuran: "One Size", rating: 4, review: 76 },
    { id: 8, nama: "Backpack Hiking 60L", harga: 1349000, img: "./img/carrier.jpg", kategori: "Tas", ukuran: "60L", rating: 5, review: 112 },
    { id: 9, nama: "Compression Shirt", harga: 949000, img: "./img/compress shirt.jpg", kategori: "Pakaian", ukuran: "M-XL", rating: 4, review: 89 },
    { id: 10, nama: "Jump Rope Pro", harga: 1149000, img: "./img/jump rope.jpg", kategori: "Aksesori", ukuran: "Adjustable", rating: 5, review: 134 },
    { id: 11, nama: "Badminton Racket Set", harga: 749000, img: "./img/set raket.jpg", kategori: "Raket", ukuran: "1 Pair", rating: 4, review: 65 },
    { id: 12, nama: "Soccer Ball Pro", harga: 1449000, img: "./img/ball.jpg", kategori: "Bola", ukuran: "Size 5", rating: 5, review: 128 },
    { id: 13, nama: "Skateboard Deck", harga: 1099000, img: "./img/skate.jpg", kategori: "Skateboard", ukuran: "8.0 inch", rating: 4, review: 91 },
    { id: 14, nama: "Resistance Bands Set", harga: 1349000, img: "./img/resist bands.jpg", kategori: "Beban", ukuran: "5 Piece", rating: 5, review: 107 },
    { id: 15, nama: "Tennis Balls Tube", harga: 899000, img: "./img/tennis tube.jpg", kategori: "Aksesori", ukuran: "3 Balls", rating: 4, review: 72 },
    { id: 16, nama: "Asics NovaBlast", harga: 1599000, img: "./img/nova blast.jpg", kategori: "Sepatu", ukuran: "38 - 45", rating: 5, review: 158 },
    { id: 17, nama: "Gym Gloves Leather", harga: 1199000, img: "./img/gym glove.jpeg", kategori: "Aksesori", ukuran: "S-XL", rating: 5, review: 119 },
    { id: 18, nama: "Kettlebell 12kg", harga: 1299000, img: "./img/ketteball.jpg", kategori: "Beban", ukuran: "12kg", rating: 4, review: 103 },
    { id: 19, nama: "Sports Water Bottle 1L", harga: 849000, img: "./img/bottle.jpg", kategori: "Aksesori", ukuran: "1L", rating: 4, review: 94 },
    { id: 20, nama: "Cycling Helmet Safety", harga: 1349000, img: "./img/helm.jpg", kategori: "Helm", ukuran: "One Size", rating: 5, review: 151 }
];

let cart = [];
let wishlist = [];
let members = JSON.parse(localStorage.getItem('members') || '[]');

if (!localStorage.getItem('members') || members.length === 0) {
    members = [
        { id: 'MBR' + (Date.now()-60000), name: 'Adi Putra', email: 'adi.putra@example.com', phone: '081234567890', dob: '1992-03-15', jk: 'Laki-laki', address: 'Jakarta', joined: new Date().toISOString() },
        { id: 'MBR' + (Date.now()-30000), name: 'Siti Nur', email: 'siti.nur@example.com', phone: '081298765432', dob: '1995-07-22', jk: 'Perempuan', address: 'Bandung', joined: new Date().toISOString() }
    ];
    localStorage.setItem('members', JSON.stringify(members));
}

function loadKatalog() {
    const katalogDiv = document.getElementById('daftarKatalog');
    katalogDiv.innerHTML = produk.map(p => `
        <div class="card" data-kategori="${p.kategori}">
            <div style="position: relative;">
                <img src="${p.img}" alt="${p.nama}">
                <div class="wishlist-icon ${wishlist.includes(p.id) ? 'active' : ''}" onclick="toggleWishlist(${p.id}, event)">❤️</div>
            </div>
            <div class="card-content">
                <h3>${p.nama}</h3>
                <div style="font-size:12px; color:#3498db; margin-bottom:8px;"><strong>${p.kategori}</strong></div>
                <div class="card-price">Rp ${p.harga.toLocaleString('id-ID')}</div>
                <div class="card-rating">${'⭐'.repeat(p.rating)} (${p.review} review)</div>
                <p><strong>Spesifikasi:</strong> ${p.ukuran}</p>
                <div class="card-buttons">
                    <button class="btn-pesan" onclick="addToCart(${p.id})">🛒 Pesan</button>
                </div>
            </div>
        </div>
    `).join('');
}

function loadWishlist() {
    const wishlistContainer = document.getElementById('wishlistContainer');
    
    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💔</div>
                <div class="empty-state-text">Wishlist Anda masih kosong</div>
                <p style="font-size: 14px;">Tambahkan produk favorit dengan mengklik ikon hati di katalog</p>
            </div>
        `;
    } else {
        wishlistContainer.innerHTML = produk
            .filter(p => wishlist.includes(p.id))
            .map(p => `
                <div class="card">
                    <div style="position: relative;">
                        <img src="${p.img}" alt="${p.nama}">
                        <div class="wishlist-icon active" onclick="toggleWishlist(${p.id}, event)">❤️</div>
                    </div>
                    <div class="card-content">
                        <h3>${p.nama}</h3>
                        <div class="card-price">Rp ${p.harga.toLocaleString('id-ID')}</div>
                        <div class="card-rating">${'⭐'.repeat(p.rating)} (${p.review} review)</div>
                        <p><strong>Ukuran:</strong> ${p.ukuran}</p>
                        <div class="card-buttons">
                            <button class="btn-pesan" onclick="addToCart(${p.id})">🛒 Pesan</button>
                        </div>
                    </div>
                </div>
            `).join('');
    }
}

function loadPesanan() {
    const pesananContainer = document.getElementById('pesananContainer');
    
    if (!orders || orders.length === 0) {
        pesananContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📦</div>
                <div class="empty-state-text">Belum ada pesanan</div>
                <p style="font-size: 14px;">Mulai berbelanja untuk melihat history pesanan Anda</p>
            </div>
        `;
        return;
    }

    pesananContainer.innerHTML = orders.map(order => {
        let statusClass = 'status-pending';
        let statusLabel = '⏳ Menunggu';
        if (order.status === 'diproses') { statusClass = 'status-diproses'; statusLabel = '🔄 Diproses'; }
        else if (order.status === 'dikirim') { statusClass = 'status-dikirim'; statusLabel = '✅ Dikirim'; }
        else if (order.status === 'dibatalkan' || order.status === 'cancelled') { statusClass = 'status-batal'; statusLabel = '❌ Dibatalkan'; }

        const date = new Date(order.date).toLocaleString('id-ID');

        const itemsHtml = order.items.map(it => {
            const prod = produk.find(p => p.id === it.id) || {};
            return `
                <div class="pesanan-details">
                    <img src="${prod.img || ''}" alt="${it.nama}" class="pesanan-img">
                    <div class="pesanan-info">
                        <div class="pesanan-nama">${it.nama} × ${it.qty}</div>
                        <div class="pesanan-harga">Rp ${(it.harga * it.qty).toLocaleString('id-ID')}</div>
                    </div>
                </div>
            `;
        }).join('');

        const actionHtml = (order.status === 'pending') ? `
            <div class="pesanan-actions">
                <button class="btn-batal" onclick="cancelOrder('${order.id}')">Batalkan Pesanan</button>
            </div>
        ` : '';

        return `
            <div class="pesanan-item">
                <div class="pesanan-header">
                    <div class="pesanan-id">${order.id}</div>
                    <div class="pesanan-status ${statusClass}">${statusLabel}</div>
                </div>
                ${itemsHtml}
                <div style="background: #ecf0f1; padding: 10px; border-radius: 8px; text-align: right;">
                    <small style="color: #7f8c8d;">Total: Rp ${order.total.toLocaleString('id-ID')}</small><br>
                    <small style="color: #7f8c8d;">📅 ${date}</small>
                </div>
                ${actionHtml}
            </div>
        `;
    }).join('');
}

function cancelOrder(orderId) {
    if (!confirm('Yakin ingin membatalkan pesanan ini?')) return;
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx === -1) {
        alert('Order tidak ditemukan.');
        return;
    }
    if (orders[idx].status !== 'pending') {
        alert('Pesanan tidak bisa dibatalkan (status bukan menunggu).');
        return;
    }

    orders[idx].status = 'dibatalkan';
    saveState();
    loadPesanan();
    alert('✅ Pesanan berhasil dibatalkan.');
}

function addToCart(id) {
    const product = produk.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.qty++;
    } else {
        cart.push({...product, qty: 1});
    }
    
    updateCart();
    saveState();
    alert('✅ ' + product.nama + ' ditambahkan ke keranjang!');
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    saveState();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');
    
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #7f8c8d;">Keranjang kosong</p>';
        totalPrice.textContent = '0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.img}" alt="">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.nama}</div>
                    <div class="cart-item-price">Rp ${item.harga.toLocaleString('id-ID')} x ${item.qty}</div>
                </div>
                <button class="cart-remove" onclick="removeFromCart(${item.id})">Hapus</button>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
        totalPrice.textContent = total.toLocaleString('id-ID');
    }

    loadPesanan();
}

function openCheckout() {
    if (cart.length === 0) { alert('Keranjang kosong. Tambahkan produk dulu.'); return; }
    document.getElementById('checkoutModal').classList.add('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('buyerName').value.trim();
    const email = document.getElementById('buyerEmail').value.trim();
    const phone = document.getElementById('buyerPhone').value.trim();
    const city = document.getElementById('buyerCity').value.trim();
    const address = document.getElementById('buyerAddress').value.trim();
    const payment = document.getElementById('paymentMethod').value;
    const shipping = document.getElementById('shippingMethod').value;

    if (!name || !email || !phone || !address || !payment || !shipping) {
        alert('Lengkapi semua field checkout.');
        return;
    }

    const total = cart.reduce((s,i)=> s + i.harga * i.qty, 0);
    const order = {
        id: 'ORD' + Date.now(),
        items: cart.map(i => ({ id: i.id, nama: i.nama, harga: i.harga, qty: i.qty })),
        total,
        customer: { name, email, phone, city, address },
        payment,
        shipping,
        date: new Date().toISOString(),
        status: 'pending'
    };

    orders.push(order);
    cart = [];
    saveState();
    updateCart();
    closeCheckout();
    closeCart();
    loadPesanan();
    alert('✅ Pesanan berhasil dibuat. Order ID: ' + order.id);
}

let orders = JSON.parse(localStorage.getItem('orders') || '[]');
cart = JSON.parse(localStorage.getItem('cart') || '[]');
wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
cart = cart.map(c => (c.id ? c : {...produk.find(p=>p.id===c), qty: c.qty || 1}));

updateCart();

function saveState() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('members', JSON.stringify(members));
}

function toggleWishlist(id, event) {
    event.stopPropagation();
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(w => w !== id);
        alert('❌ Dihapus dari wishlist');
    } else {
        wishlist.push(id);
        alert('❤️ Ditambahkan ke wishlist');
    }
    loadKatalog();
    loadWishlist();
    saveState();
}

document.getElementById('cartIcon').addEventListener('click', () => {
    document.getElementById('cartModal').classList.add('active');
});

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
}

document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        
        link.classList.add('active');
        const target = document.getElementById(link.dataset.target);
        target.classList.add('active');
        
        document.getElementById('page-title').textContent = link.textContent.trim();
        
        if (link.dataset.target === 'katalog') {
            loadKatalog();
        } else if (link.dataset.target === 'wishlist') {
            loadWishlist();
        } else if (link.dataset.target === 'pesanan') {
            loadPesanan();
        }
    });
});

document.getElementById('searchPeminjam').addEventListener('keyup', function() {
    const filter = this.value.toLowerCase();
    const kategoriFilter = document.getElementById('filterKategori').value.toLowerCase();
    const hargaFilter = document.getElementById('filterHarga').value;
    
    document.querySelectorAll('#daftarKatalog .card').forEach(card => {
        const nama = card.querySelector('h3').textContent.toLowerCase();
        const kategori = card.dataset.kategori.toLowerCase();
        
        const matchNama = nama.includes(filter);
        const matchKat = !kategoriFilter || kategori.includes(kategoriFilter);
        const matchHarga = applyHargaFilter(card, hargaFilter);
        
        card.style.display = (matchNama && matchKat && matchHarga) ? '' : 'none';
    });
});

document.getElementById('filterKategori').addEventListener('change', function() {
    const kategoriFilter = this.value.toLowerCase();
    const searchFilter = document.getElementById('searchPeminjam').value.toLowerCase();
    const hargaFilter = document.getElementById('filterHarga').value;
    
    document.querySelectorAll('#daftarKatalog .card').forEach(card => {
        const kategori = card.dataset.kategori.toLowerCase();
        const nama = card.querySelector('h3').textContent.toLowerCase();
        
        const matchKat = !kategoriFilter || kategori.includes(kategoriFilter);
        const matchNama = nama.includes(searchFilter);
        const matchHarga = applyHargaFilter(card, hargaFilter);
        
        card.style.display = (matchKat && matchNama && matchHarga) ? '' : 'none';
    });
});

document.getElementById('filterHarga').addEventListener('change', function() {
    const hargaFilter = this.value;
    const kategoriFilter = document.getElementById('filterKategori').value.toLowerCase();
    const searchFilter = document.getElementById('searchPeminjam').value.toLowerCase();
    
    document.querySelectorAll('#daftarKatalog .card').forEach(card => {
        const kategori = card.dataset.kategori.toLowerCase();
        const nama = card.querySelector('h3').textContent.toLowerCase();
        
        const matchKat = !kategoriFilter || kategori.includes(kategoriFilter);
        const matchNama = nama.includes(searchFilter);
        const matchHarga = applyHargaFilter(card, hargaFilter);
        
        card.style.display = (matchKat && matchNama && matchHarga) ? '' : 'none';
    });
});

function applyHargaFilter(card, hargaFilter) {
    if (!hargaFilter) return true;
    
    const hargaText = card.querySelector('.card-price').textContent;
    const harga = parseInt(hargaText.replace(/\D/g, ''), 10);
    const maxHarga = parseInt(hargaFilter, 10);
    
    if (hargaFilter === '800000') return harga < 800000;
    if (hargaFilter === '1200000') return harga >= 800000 && harga <= 1200000;
    if (hargaFilter === '1500000') return harga > 1200000 && harga <= 1500000;
    if (hargaFilter === '9999999') return harga > 1500000;
    
    return true;
}

loadKatalog();

function renderPopular(limit = 6) {
    const el = document.getElementById('popularProducts');
    if (!el) return;
    const list = produk.slice(0, limit);
    el.innerHTML = list.map(p => `
        <div class="card" data-kategori="${p.kategori || ''}">
            <img src="${p.img}" alt="${escapeHtml(p.nama)}">
            <div class="card-content">
                <h3>${escapeHtml(p.nama)}</h3>
                <div class="card-price">Rp ${p.harga.toLocaleString('id-ID')}</div>
                <div class="card-rating">${'⭐'.repeat(p.rating)} (${p.review} review)</div>
                <p><strong>Ukuran:</strong> ${escapeHtml(p.ukuran || '-')}</p>
            </div>
        </div>
    `).join('');
}

renderPopular(6);

function clearHistory() {
    const cancelledOrCompleted = orders.filter(o => o.status === 'dibatalkan' || o.status === 'dikirim');
    
    if (cancelledOrCompleted.length === 0) {
        alert('Tidak ada pesanan yang dibatalkan atau selesai untuk dihapus.');
        return;
    }

    if (!confirm(`Yakin ingin menghapus ${cancelledOrCompleted.length} pesanan (yang dibatalkan & selesai)? Aksi ini tidak bisa dibatalkan.`)) {
        return;
    }

    orders = orders.filter(o => o.status !== 'dibatalkan' && o.status !== 'dikirim');
    saveState();
    loadPesanan();
    alert('✅ History pesanan berhasil dihapus.');
}

function updateDateTime() {
    const el = document.getElementById('dateTime');
    if (!el) return;
    const now = new Date();
    const date = now.toLocaleDateString('id-ID', {
        weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
    });
    const time = now.toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    el.textContent = `📅 ${date} • ${time}${tz ? ' • ' + tz : ''}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);

document.getElementById('formPendaftaran').addEventListener('submit', function(e) {
    e.preventDefault();
    const idField = document.getElementById('memberId');
    const name = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('hp').value.trim();
    const dob = document.getElementById('tglLahir').value;
    const jk = document.getElementById('jk').value;
    const address = document.getElementById('alamat').value.trim();

    if (!name || !email) {
        alert('Nama dan email wajib diisi.');
        return;
    }

    if (idField.value) {
        const idx = members.findIndex(m => m.id === idField.value);
        if (idx !== -1) {
            members[idx] = { ...members[idx], name, email, phone, dob, jk, address };
            alert('✅ Data member diperbarui.');
        }
        idField.value = '';
        this.querySelector('button[type="submit"]').textContent = 'Daftar Member';
    } else {
        const member = {
            id: 'MBR' + Date.now(),
            name,
            email,
            phone,
            dob,
            jk,
            address,
            joined: new Date().toISOString()
        };
        members.push(member);
        alert('✅ Member berhasil ditambahkan.');
    }

    saveState();
    renderMembers();
    this.reset();
});

function renderMembers() {
    const container = document.getElementById('memberList');
    const q = (document.getElementById('searchMember')?.value || '').toLowerCase();
    if (!members || members.length === 0) {
        container.innerHTML = '<div class="member-empty">Belum ada member terdaftar.</div>';
        return;
    }

    const filtered = members.filter(m => {
        if (!q) return true;
        return m.name.toLowerCase().includes(q) || (m.email || '').toLowerCase().includes(q) || (m.phone || '').toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
        container.innerHTML = '<div class="member-empty">Tidak ada member sesuai pencarian.</div>';
        return;
    }

    container.innerHTML = `
        <table class="member-table" role="table" aria-label="Daftar Member">
            <thead>
                <tr>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>No. Telp</th>
                    <th>Lahir</th>
                    <th>JK</th>
                    <th>Terdaftar</th>
                    <th style="width:140px;text-align:right">Aksi</th>
                </tr>
            </thead>
            <tbody>
                ${filtered.map(m => `
                    <tr>
                        <td>${escapeHtml(m.name)}</td>
                        <td>${escapeHtml(m.email)}</td>
                        <td>${escapeHtml(m.phone || '-')}</td>
                        <td>${m.dob || '-'}</td>
                        <td>${m.jk || '-'}</td>
                        <td>${new Date(m.joined).toLocaleDateString('id-ID')}</td>
                        <td style="text-align:right">
                            <div class="member-actions">
                                <button class="btn-edit" onclick="startEditMember('${m.id}')">Edit</button>
                                <button class="btn-delete" onclick="deleteMember('${m.id}')">Hapus</button>
                            </div>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function startEditMember(id) {
    const m = members.find(x => x.id === id);
    if (!m) return alert('Member tidak ditemukan.');
    document.getElementById('memberId').value = m.id;
    document.getElementById('nama').value = m.name || '';
    document.getElementById('email').value = m.email || '';
    document.getElementById('hp').value = m.phone || '';
    document.getElementById('tglLahir').value = m.dob || '';
    document.getElementById('jk').value = m.jk || '';
    document.getElementById('alamat').value = m.address || '';
    document.getElementById('formPendaftaran').querySelector('button[type="submit"]').textContent = 'Simpan Perubahan';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteMember(id) {
    if (!confirm('Yakin ingin menghapus member ini?')) return;
    members = members.filter(m => m.id !== id);
    saveState();
    renderMembers();
    alert('✅ Member dihapus.');
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

renderMembers();
document.getElementById('searchMember')?.addEventListener('keyup', () => renderMembers());