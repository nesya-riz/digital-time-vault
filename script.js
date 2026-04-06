let db = [];

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btnSimpan').addEventListener('click', saveData);
    document.getElementById('btnUpdate').addEventListener('click', updateData);
    document.getElementById('closeModal').addEventListener('click', () => {
        document.getElementById('editModal').style.display = 'none';
    });
    
    renderData();
});

const saveData = () => {
    const title = document.getElementById('title').value;
    const msg = document.getElementById('message').value;
    const targetDate = document.getElementById('unlockDate').value;

    if (!title || !msg || !targetDate) {
        return alert("Harap isi semua kolom formulir!");
    }

    db.push({
        id: "ID-" + Math.floor(Math.random() * 9999),
        title: title.toUpperCase(),
        message: msg,
        unlockDate: targetDate,
        createdAt: new Date().toLocaleDateString()
    });

    document.getElementById('vaultForm').reset();
    renderData();
};

const renderData = () => {
    const list = document.getElementById('capsule-container');
    list.innerHTML = db.length ? '' : '<p style="color:red; text-align:center;">DATABASE KOSONG.</p>';

    db.forEach(item => {
        const waktuSisa = new Date(item.unlockDate).getTime() - new Date().getTime();
        const isLocked = waktuSisa > 0;
        const sisaHari = Math.ceil(waktuSisa / (1000 * 60 * 60 * 24));

        const card = document.createElement('div');
        card.className = `capsule-card ${isLocked ? 'locked' : ''}`;
        
        const teksPesan = isLocked ? `[ TERKUNCI ] <br> <span style="font-size: 0.85rem; color: var(--text-muted); margin-top: 5px; display: inline-block;">Buka dalam: ${sisaHari} Hari</span>` : item.message;
        const tombolEdit = isLocked ? `<button class="btn btn-outline" onclick="bukaEdit('${item.id}')">Edit</button>` : '';

        card.innerHTML = `
            <div class="capsule-header">
                <div>
                    <span class="status-badge ${isLocked ? 'locked' : 'unlocked'}">${isLocked ? 'Terkunci' : 'Terbuka'}</span>
                    <div class="capsule-title">${item.title}</div>
                </div>
                <div class="status-icon">${isLocked ? '🔒' : '🔓'}</div>
            </div>
            <div class="capsule-date">
                <strong>Dibuat:</strong> ${item.createdAt} <br> 
                <strong>Target Buka:</strong> ${item.unlockDate}
            </div>
            <div class="capsule-message">${teksPesan}</div>
            <div class="card-actions">
                ${tombolEdit}
                <button class="btn btn-danger" onclick="hapusData('${item.id}')">Hapus</button>
            </div>
        `;
        list.appendChild(card);
    });
};

const bukaEdit = (id) => {
    const itemTarget = db.find(k => k.id === id);
    if (!itemTarget) return;

    document.getElementById('editId').value = itemTarget.id;
    document.getElementById('editMessage').value = itemTarget.message;
    document.getElementById('editModal').style.display = 'block';
};

const updateData = () => {
    const ambilId = document.getElementById('editId').value;
    const indeksData = db.findIndex(k => k.id === ambilId);
    
    if (indeksData !== -1) {
        db[indeksData].message = document.getElementById('editMessage').value;
        
        document.getElementById('editModal').style.display = 'none';
        renderData();
    }
};

const hapusData = (idTarget) => {
    if (confirm("Apakah kamu yakin ingin menghapus kapsul waktu secara permanen?")) {
        db = db.filter(item => item.id !== idTarget);
        
        renderData();
    }
};
