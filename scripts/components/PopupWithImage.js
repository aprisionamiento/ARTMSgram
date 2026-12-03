import Popup from './Popup.js';

class PopupWithImage extends Popup {
    constructor(selector) {
        super(selector);
        this._image = this._popup.querySelector('#popup__card-image');
        this._title = this._popup.querySelector('#popup__card-title');
        this._description = this._popup.querySelector('#popup__card-description');
        this._counter = this._popup.querySelector('#popup__card-counter');
    }

    // Fills the viewer. Can be called again while open (prev / next).
    open({ link, title, description }, counterText = '') {
        this._image.src = link;
        this._image.alt = title || 'Imagen del post';
        this._title.textContent = title || '';
        this._description.textContent = description || '';
        this._counter.textContent = counterText;

        super.open();
    }
}

export default PopupWithImage;
