import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { Toaster } from 'react-hot-toast';
import css from './App.module.css';
import SearchBox from '../SearchBox/SearchBox';
import Pagination from '../Pagination/Pagination';
import NoteList from '../NoteList/NoteList';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { fetchNotes } from '../../services/noteService';

const PER_PAGE = 12;

export default function App() {
    const [page, setPage] = useState(1);
    const [inputValue, setInputValue] = useState('');
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['notes', page, search],
        queryFn: () => fetchNotes({ page, perPage: PER_PAGE, search }),
        placeholderData: keepPreviousData,
    });

    const notes = data?.notes ?? [];
    const totalPages = data?.totalPages ?? 0;

    if (totalPages > 0 && page > totalPages) {
        setPage(totalPages);
    }

    const updateSearch = useDebouncedCallback((value: string) => {
        setSearch(value.trim());
        setPage(1);
    }, 500);

    const handleSearchChange = (value: string) => {
        setInputValue(value);
        updateSearch(value);
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                <SearchBox value={inputValue} onChange={handleSearchChange} />
                {totalPages > 1 && (
                    <Pagination pageCount={totalPages} currentPage={page} onPageChange={setPage} />
                )}
                <button className={css.button} onClick={openModal}>
                    Create note +
                </button>
            </header>
            {isLoading && <Loader />}
            {isError && <ErrorMessage />}
            {notes.length > 0 && <NoteList notes={notes} />}
            {isModalOpen && (
                <Modal onClose={closeModal}>
                    <NoteForm onClose={closeModal} />
                </Modal>
            )}
            <Toaster position="top-right" />
        </div>
    );
}
