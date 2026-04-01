import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from "react-toastify"
import { v4 } from 'uuid'

const Modal = ({ closeModal, addOrChangeNoteHandler, isEdit, currentNote, isDelete, deleteNoteHandler,note}) => {
  let [title, setTitle] = useState(currentNote?.title ?? '')
  let [text, setText] = useState(currentNote?.text ?? '')
  const addNoteOrChange = () => {
    title = title.trim()
    text = text.trim()
    if (title.length > 0 && text.length > 0) {
      const note = {
        id: currentNote ? currentNote.id : v4(),
        title: title,
        text: text,
        date: currentNote ? currentNote.date : new Date().toLocaleDateString()
      }
      addOrChangeNoteHandler(note)
      let message = currentNote ? 'изменена' : 'добавлена'
      toast.success(`Заметка успешно ${message}`, {
        position: 'top-right',
        autoClose: 2000
      })
      closeModal()
    } else {
      toast.error('Нужно минимум вести 2 символа', {
        position: 'top-right',
        autoClose: 2000
      })
    }

  }
  const { t } = useTranslation()



  return (
    <>
      {isDelete
        ?
        <div className="modal" onClick={() => closeModal()}>
          <div className="modal__box" onClick={(event) => event.stopPropagation()}>
            <h2 className="modal__box-title">
              {t('delete')}{t('note')}
            </h2>
            <div className="modal__box-buttons">
              <button onClick={() => closeModal()} className="modal__box-button color2">{t("cancel")}</button>
              <button onClick={() => deleteNoteHandler(note.id)} className="modal__box-button color">
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
        :
        <div className="modal" onClick={() => closeModal()}>
          <div className="modal__box" onClick={(event) => event.stopPropagation()}>
            <h2 className="modal__box-title">
              {isEdit ? t('edit') : t('add')} {t('note')}
            </h2>
            <div className="modal__box-fields">
              <div className="modal__box-field">
                <input
                  placeholder="title"
                  type="text"
                  className="modal__box-field-input"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
                <span className="modal__box-field-span">Title</span>
              </div>
              <div className="modal__box-field">
                <input
                  placeholder="text"
                  type="text"
                  className="modal__box-field-input"
                  value={text}
                  onChange={(event) => setText(event.target.value)}
                />
                <span className="modal__box-field-span">text</span>
              </div>
            </div>
            <div className="modal__box-buttons">
              <button onClick={() => closeModal()} className="modal__box-button color2">{t("cancel")}</button>
              <button onClick={() => addNoteOrChange()} className="modal__box-button color">
                {isEdit ? t('edit') : t('add')}
              </button>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default Modal