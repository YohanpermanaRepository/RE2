import React from 'react';
import NoteList from '../components/list_catatan';
import SearchBar from '../components/searching';
import ButtonAction from '../components/ButtonAction';
import Loading from '../components/Loading';
import LocaleContext from '../contexts/LocaleContext';
import { getActiveNotes } from '../utils/network-data';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';

function Home() {
    // Mengambil fungsi penerjemah teks dari konteks bahasa
    const { selectLanguage } = React.useContext(LocaleContext);

    // State untuk menyimpan parameter pencarian pada URL
    const [searchParams, setSearchParams] = useSearchParams();

    // State utama: daftar catatan aktif dan status loading
    const [notes, setNotes] = React.useState([]);
    const [loading, setLoading] = React.useState(true);

    // Mengambil kata kunci pencarian dari parameter URL (jika ada)
    const [keyword, setKeyword] = React.useState(() => {
        return searchParams.get('keyword') || '';
    });

    // Mengambil data catatan aktif dari server ketika komponen pertama kali dirender
    React.useEffect(() => {
        getActiveNotes().then(({ data }) => {
            setNotes(data);      // Menyimpan data catatan ke state
            setLoading(false);   // Menghentikan indikator loading
        });
    }, []);

    // Hook untuk navigasi ke halaman lain
    const navigate = useNavigate();

    // Fungsi untuk berpindah ke halaman tambah catatan baru
    function onAddButtonHandler() {
        navigate('/notes/new');
    }

    // Fungsi untuk mengubah kata kunci pencarian dan memperbarui URL
    function onKeywordChangeHandler(keyword) {
        setKeyword(keyword);
        setSearchParams({ keyword });
    }

    // Melakukan filter pada catatan sesuai dengan keyword pencarian
    const filteredNotes = notes.filter(({ title }) => {
        return title.toLowerCase().includes(keyword.toLowerCase());
    });

    // Jika data masih dimuat, tampilkan komponen Loading
    if (loading) {
        return <Loading />;
    }

    // Tampilan utama halaman beranda (daftar catatan aktif)
    return (
        <section className='homepage'>
            {/* Judul halaman, ditampilkan sesuai bahasa yang dipilih */}
            <h2>{selectLanguage({ id: 'Cari Catatanku', en: 'Search My Notes' })}</h2>

            {/* Komponen pencarian catatan */}
            <SearchBar keyword={keyword} keywordChange={onKeywordChangeHandler} />

            {/* Komponen daftar catatan yang sudah difilter */}
            <NoteList notes={filteredNotes} />

            {/* Tombol aksi mengambang untuk menambah catatan baru */}
            <div className='homepage__action'>
                <ButtonAction
                    title={selectLanguage({ id: 'Tambah', en: 'Add' })}
                    onClick={onAddButtonHandler}
                    icon={<FiPlus />}
                />
            </div>
        </section>
    );
}

export default Home;
