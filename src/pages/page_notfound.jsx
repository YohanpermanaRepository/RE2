import React from 'react';
import LocaleContext from '../contexts/LocaleContext';

// Halaman 404 ketika halaman tidak ditemukan
function NotFoundPag() {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    return (
        <section>
            {/* Menampilkan kode error */}
            <h2>404</h2>

            {/* Pesan halaman tidak ditemukan sesuai bahasa */}
            <p>{selectLanguage({ id: 'Halaman tidak ditemukan', en: 'Page not found' })}</p>
        </section>
    );
}

export default NotFoundPag;
