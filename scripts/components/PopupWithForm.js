import Popup from './Popup.js';

class PopupWithForm extends Popup {
    constructor(selector, handleFormSubmit) {
        super(selector);
        this._handleFormSubmit = handleFormSubmit;
        this._form = this._popup.querySelector('form');
        this._inputs = this._form.querySelectorAll('input');
    }

    _getInputValues() {
        const values = {};
        this._inputs.forEach((input) => {
            values[input.name] = input.value;
        });
        return values;
    }

    setInputValues(values) {
        this._inputs.forEach((input) => {
            if (input.name in values) input.value = values[input.name];
        });
    }

    setEventListeners() {
        super.setEventListeners();

        this._form.addEventListener('submit', (event) => {
            event.preventDefault();
            api.createCard(this._getInputValues());
            this._handleFormSubmit(this._getInputValues());
        });
    }

    close() {
        super.close();
        this._form.reset();
    }
}

export default PopupWithForm;
