import React from 'react';
import ButtonAction from '../components/ButtonAction';
import DetailCatatan from '../components/detail_catatan';
import Loading from '../components/Loading';
import LocaleContext from '../contexts/LocaleContext';
import { useNavigate, useParams } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../utils/network-data';
import { FiTrash2 } from 'react-icons/fi';
import { BiArchiveIn, BiArchiveOut } from 'react-icons/bi';
import Swal from 'sweetalert2';

// Halaman detail untuk menampilkan isi catatan dan aksi terkait
function DetailNotePage() {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // Mengambil ID catatan dari parameter URL
    const { id } = useParams();

    // Hook untuk navigasi antar halaman
    const navigate = useNavigate();

    // State untuk menyimpan data catatan dan status loading
    const [note, setNote] = React.useState({});
    const [loading, setLoading] = React.useState(true);

    // Memuat data catatan berdasarkan ID saat pertama kali render
    React.useEffect(() => {
        getNote(id).then(({ data }) => {
            setNote(data);      // Simpan data catatan
            setLoading(false);  // Set loading selesai
        });
    }, []);

    // Handler untuk menghapus catatan
    async function deleteNotenHandler() {
        const result = await Swal.fire({
            title: selectLanguage({ id: 'Hapus catatan ini?', en: 'Delete this note?' }),
            text: selectLanguage({
                id: 'Tindakan ini tidak dapat dibatalkan. Catatan akan dihapus selamanya.',
                en: 'This action cannot be undone. The note will be deleted permanently.',
            }),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: selectLanguage({ id: 'Hapus Sekarang', en: 'Delete Now' }),
            cancelButtonText: selectLanguage({ id: 'Kembali', en: 'Go Back' }),
        });

        if (result.isConfirmed) {
            await deleteNote(id);  // Hapus catatan di server
            await Swal.fire({
                icon: 'success',
                title: selectLanguage({ id: 'Catatan telah dihapus.', en: 'The note has been deleted.' }),
                text: selectLanguage({ id: 'Catatan berhasil dihapus dari daftar Anda.', en: 'The note was successfully removed from your list.' }),
                confirmButtonText: 'OK',
            });
            // Navigasi kembali sesuai status arsip
            note.archived ? navigate('/archives') : navigate('/');
        }
    }

    // Handler untuk mengarsipkan catatan
    async function archiveNotenHandler() {
        await archiveNote(id);
        navigate('/');
    }

    // Handler untuk mengaktifkan catatan yang diarsipkan
    async function unarchiveNoteHandler() {
        await unarchiveNote(id);
        navigate('/archives');
    }

    // Tampilkan loading jika data belum siap
    if (loading) {
        return <Loading />;
    }

    // Tampilkan pesan jika catatan tidak ditemukan
    if (note === null) {
        return (
            <p>
                {selectLanguage({
                    id: `Note dengan ID "${id}" tidak tersedia.`,
                    en: `Note with ID "${id}" not available.`
                })}
            </p>
        );
    }

    // Tampilan utama halaman detail catatan
    return (
        <section>
            {/* Komponen detail catatan */}
            <DetailCatatan {...note} />

            {/* Tombol aksi: arsip/aktifkan dan hapus */}
            <div className='detail-page__action'>
                <ButtonAction
                    title={note.archived
                        ? selectLanguage({ id: 'Aktifkan', en: 'Activate' })
                        : selectLanguage({ id: 'Arsipkan', en: 'Archive' })
                    }
                    onClick={note.archived ? unarchiveNoteHandler : archiveNotenHandler}
                    icon={note.archived ? <BiArchiveOut /> : <BiArchiveIn />}
                />
                <ButtonAction
                    title={selectLanguage({ id: 'Hapus', en: 'Delete' })}
                    onClick={deleteNotenHandler}
                    icon={<FiTrash2 />}
                />
            </div>
        </section>
    );
}

export default DetailNotePage;
