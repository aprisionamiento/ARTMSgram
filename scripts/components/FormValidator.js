class FormValidator {
    constructor(formSelector, config = {}) {
        this._form = document.querySelector(formSelector);

        if (!this._form) {
            throw new Error(`FormValidator: no form found for selector "${formSelector}"`);
        }

        this._config = {
            inputSelector: "input",
            submitButtonSelector: "button[type='submit']",
            inputErrorClass: "form__input_invalid",
            errorClass: "form__error",
            errorVisibleClass: "form__error_visible",
            inactiveButtonClass: "form__button_disabled",
            ...config,
        };

        this._inputs = Array.from(
            this._form.querySelectorAll(this._config.inputSelector)
        );
        this._submitButton = this._form.querySelector(
            this._config.submitButtonSelector
        );

        // One <span> per input, created once so the HTML stays clean.
        this._errorElements = new Map();
        this._inputs.forEach((input) => {
            const error = document.createElement("span");
            error.className = this._config.errorClass;
            error.id = `${input.id}-error`;
            error.setAttribute("aria-live", "polite");
            input.insertAdjacentElement("afterend", error);
            input.setAttribute("aria-describedby", error.id);
            this._errorElements.set(input, error);
        });
    }

    _getMessage(input) {
        const { validity } = input;
        if (validity.valid) return "";

        if (validity.valueMissing) return "Este campo es obligatorio.";
        if (validity.typeMismatch && input.type === "url") {
            return "Ingresa una URL válida (https://...).";
        }
        if (validity.tooShort) {
            return `Escribe al menos ${input.minLength} caracteres (llevas ${input.value.length}).`;
        }
        if (validity.tooLong) {
            return `Máximo ${input.maxLength} caracteres.`;
        }
        // Fallback to the browser's own message for anything else.
        return input.validationMessage;
    }

    _showError(input) {
        const error = this._errorElements.get(input);
        input.classList.add(this._config.inputErrorClass);
        error.textContent = this._getMessage(input);
        error.classList.add(this._config.errorVisibleClass);
    }

    _hideError(input) {
        const error = this._errorElements.get(input);
        input.classList.remove(this._config.inputErrorClass);
        error.textContent = "";
        error.classList.remove(this._config.errorVisibleClass);
    }

    _checkInput(input) {
        if (input.validity.valid) this._hideError(input);
        else this._showError(input);
    }

    _hasInvalidInput() {
        return this._inputs.some((input) => !input.validity.valid);
    }

    _toggleButton() {
        if (!this._submitButton) return;
        const invalid = this._hasInvalidInput();
        this._submitButton.disabled = invalid;
        this._submitButton.classList.toggle(
            this._config.inactiveButtonClass,
            invalid
        );
    }

    isValid() {
        return !this._hasInvalidInput();
    }

    // Call this when a popup opens or closes so old errors never linger.
    resetValidation() {
        this._inputs.forEach((input) => this._hideError(input));
        this._toggleButton();
    }

    setEventListeners() {
        // We render our own messages, so turn off the browser's bubbles.
        this._form.noValidate = true;

        this._inputs.forEach((input) => {
            input.addEventListener("input", () => {
                this._checkInput(input);
                this._toggleButton();
            });
        });

        // The form's own reset() fires this event; keep the UI in sync.
        this._form.addEventListener("reset", () => {
            // Wait a tick: inputs are cleared after the reset event.
            setTimeout(() => this.resetValidation(), 0);
        });

        this._toggleButton();
    }
}