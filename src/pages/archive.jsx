import React from 'react';
import NoteList from '../components/list_catatan';
import SearchBar from '../components/searching';
import Loading from '../components/Loading';
import LocaleContext from '../contexts/LocaleContext';
import { getArchivedNotes } from '../utils/network-data';
import { useSearchParams } from 'react-router-dom';

function Archived() {
    // Mengambil fungsi penerjemah teks dari konteks bahasa
    const { selectLanguage } = React.useContext(LocaleContext);

    // Mengelola parameter URL untuk fitur pencarian
    const [searchParams, setSearchParams] = useSearchParams();

    // State untuk menyimpan data catatan dan status pemuatan
    const [notes, setNotes] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    // Mengambil kata kunci pencarian dari parameter URL (jika ada)
    const [keyword, setKeyword] = React.useState(() => {
        return searchParams.get('keyword') || '';
    });

    // Memuat data catatan arsip saat komponen pertama kali dirender
    React.useEffect(() => {
        getArchivedNotes().then(({ data }) => {
            setNotes(data);      // Menyimpan hasil catatan arsip
            setLoading(false);   // Menandakan proses loading selesai
        });
    }, []);

    // Handler untuk mengubah kata kunci pencarian dan memperbarui URL
    function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    // Menyaring catatan berdasarkan judul sesuai kata kunci yang diketik
    const filteredNotes = notes.filter(({ title }) => {
        return title.toLowerCase().includes(keyword.toLowerCase());
    });

    // Menampilkan komponen loading jika data masih diambil
    if (loading) {
        return <Loading />;
    }

    // Tampilan utama halaman arsip catatan
    return (
        <section className='homepage'>
            <h2>{selectLanguage({ id: 'Daftar Arsip Catatanku', en: 'Archived MyNotes List' })}</h2>

            {/* Komponen pencarian catatan */}
            <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />

            {/* Komponen daftar catatan hasil filter */}
            <NoteList notes={filteredNotes} />
        </section>
    );
}

export default Archived;
