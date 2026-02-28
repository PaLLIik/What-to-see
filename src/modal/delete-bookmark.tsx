import { createPortal } from "react-dom";
import paperСlip from "../assets/paper-clip.svg";

type DeleteBookmarkProps = {
  open: boolean;
  onClick: () => void;
};

export default function DeleteBookmark({ open, onClick }: DeleteBookmarkProps) {
  const modal = (
    <div
      className={
        open ? "modal modal-delete-bookmark modal-open" : "modal modal-delete-bookmark"
      }
    >
      <div className="modal-content">
						<h2 className="modal-title">Редактирование закладки</h2>
						<label>Название</label>
						<input className="input" type="text" placeholder="Type something here..."/>
	
						<label>Год выпуска</label>
						<input className="input" type="text" placeholder="Type something here..."/>
	
						<label>Постер</label>
						<div className="input_container">
						<input className="input paper-clip" type="text" placeholder="Type something here..."/>
						<img className="input-img" src={paperСlip} alt="Icon"/>
						</div>
						<label className="label-delete">Удалить закладку</label>
						<button className="modal-btn delete-btn">Удалить</button>
						<div className="modal-buttons">
								<button type="button" className="modal-btn cancel-Bookmark" onClick={onClick}>Отменить</button>
								<button type="button" className="modal-btn save-Bookmark" onClick={onClick}>Сохранить</button>
						</div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
