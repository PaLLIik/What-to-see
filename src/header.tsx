import CreationBookmark from "./modal/creation-bookmark";
import DeleteBookmark from "./modal/delete-bookmark";
import logo from "./assets/logo-top.svg";
import { useState } from "react";
import type { Dispatch, RefObject, SetStateAction } from "react";
import { useScrollDirection } from "./hooks/use-scroll-direction";

interface CreateMoviePayload {
  title: string;
  year: string;
  posterUrl: string;
}

interface SearchInputProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  scrollContainerRef: RefObject<HTMLElement | null>;
  onCreateMovie: (data: CreateMoviePayload) => void;
}

export default function Header({
  search,
  setSearch,
  scrollContainerRef,
  onCreateMovie,
}: SearchInputProps) {
  const [openAdd, setOpenAdd] = useState(false);
  const [openDel, setOpenDel] = useState(false);
  const scrollDirection = useScrollDirection(scrollContainerRef, 10);
  const isHidden = scrollDirection === "down";

  return (
    <header className={`header ${isHidden ? "header--hidden" : ""}`}>
      <img className="logo" src={logo} alt="logo" />
      <div className="search-line">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
          placeholder="Type something here..."
        />
        <button
          className="button button-yellow add-bookmark"
          onClick={() => setOpenAdd(true)}
        >
          Добавить
        </button>
        <button
          className="button button-yellow what-see"
          onClick={() => setOpenDel(true)}
        >
          Что посмотреть?
        </button>
      </div>
      <CreationBookmark
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSave={onCreateMovie}
      />
      <DeleteBookmark open={openDel} onClick={() => setOpenDel(false)} />
    </header>
  );
}