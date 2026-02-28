import { createPortal } from "react-dom";
import { useRef, useState } from "react";
import paperСlip from "../assets/paper-clip.svg";

type CreationBookmarkProps = {
  open: boolean;
  onClose: () => void;
  onSave: (data: { title: string; year: string; posterUrl: string }) => void;
};

export default function CreationBookmark({ open, onClose, onSave }: CreationBookmarkProps) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (posterUrl.startsWith("blob:")) {
        URL.revokeObjectURL(posterUrl);
      }
      setPosterUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    onSave({ title, year, posterUrl });
    setTitle("");
    setYear("");
    setPosterUrl("");
    onClose();
  };

  const modal = (
    <div
      className={
        open ? "modal modal-creation-bookmark modal-open" : "modal modal-creation-bookmark"
      }
    >
      <div className="modal-content">
        <form name="modal-form">
          <h2 className="modal-title">Создание закладки</h2>
          <label>Название</label>
          <input
            className="input"
            type="text"
            name="inputTitle"
            placeholder="Type something here..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <label>Год выпуска</label>
          <input
            className="input"
            type="text"
            name="inputData"
            placeholder="Type something here..."
            value={year}
            onChange={(event) => setYear(event.target.value)}
          />

          <label>Постер</label>
          <div className="input_container">
            <input
              className="input paper-clip"
              type="text"
              name="inputPoster"
              placeholder="Type something here..."
              value={posterUrl}
              onChange={(event) => setPosterUrl(event.target.value)}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ position: "absolute", width: 0, height: 0, opacity: 0 }}
              onChange={handleFileChange}
              aria-hidden
            />
            <img
              className="input-img"
              src={paperСlip}
              alt="Выбрать изображение"
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
            />
          </div>
          <div className="modal-buttons">
            <button
              type="button"
              className="modal-btn cancel-Bookmark"
              onClick={onClose}
            >
              Отменить
            </button>
            <button
              type="button"
              className="modal-btn save-Bookmark"
              onClick={handleSave}
            >
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
