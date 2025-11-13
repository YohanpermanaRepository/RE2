import React from "react" // Mengimpor React
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

// Komponen SearchBar untuk mencari catatan berdasarkan keyword
function SearchBar({ keyword, keywordChange }) {
    const { selectLanguage } = React.useContext(LocaleContext);
    return (
        <section className='search-bar'>
            <input
                type='text'
                placeholder={selectLanguage({ id: 'Cari judul', en: 'Search title' })}
                value={keyword}
                onChange={(event) => keywordChange(event.target.value)}
            />
        </section>
    );
}
// Validasi tipe props
SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired, // keyword wajib string
    keywordChange: PropTypes.func.isRequired, // fungsi perubahan keyword wajib ada
}

export default SearchBar // Mengekspor komponen
