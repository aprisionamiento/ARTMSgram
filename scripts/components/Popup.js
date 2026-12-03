class Popup {
    constructor(selector) {
        this._popup = document.querySelector(selector);
        this._handleEscClose = this._handleEscClose.bind(this);
    }

    open() {
        this._popup.classList.add('popup__open');
        this._popup.setAttribute('aria-hidden', 'false');
        document.body.classList.add('popup__body-lock');
        document.addEventListener('keydown', this._handleEscClose);
    }

    close() {
        this._popup.classList.remove('popup__open');
        this._popup.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('popup__body-lock');
        document.removeEventListener('keydown', this._handleEscClose);
    }

    _handleEscClose(event) {
        if (event.key === 'Escape') this.close();
    }

    setEventListeners() {
        this._popup.addEventListener('click', (event) => {
            const clickedOverlay = event.target === this._popup;
            const clickedCloseButton = event.target.closest('.popup__close');

            if (clickedOverlay || clickedCloseButton) this.close();
        });
    }
}

export default Popup;
