fetch('navbar.html')
    .then(response => {
    if (!response.ok) {
        throw new Error('Gagal memuat navbar');
    }
    return response.text();
    })
    .then(data => {
    document.getElementById('navBar').innerHTML = data;
    })
    .catch(error => {
    console.error('Terjadi kesalahan:', error);
});


fetch('footer.html')
    .then(response => {
    if (!response.ok) {
        throw new Error('Gagal memuat footer');
    }
    return response.text();
    })
    .then(data => {
    document.getElementById('footer').innerHTML = data;
    })
    .catch(error => {
    console.error('Terjadi kesalahan:', error);
});
