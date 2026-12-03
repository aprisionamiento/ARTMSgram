class Card {
    constructor(member, templateSelector, { handleCardClick, handleDeleteClick }) {
        this._member = member;
        this._templateSelector = templateSelector;
        this._handleCardClick = handleCardClick;
        this._handleDeleteClick = handleDeleteClick;
    }

    _getTemplate() {
        return document
            .querySelector(this._templateSelector)
            .content.querySelector('.card')
            .cloneNode(true);
    }

    _getImageSource() {
        return this._member.link || this._member.image || '';
    }

    _handleLike(event) {
        event.stopPropagation();
        const liked = this._likeButton.classList.toggle('liked');
        this._likeButton.setAttribute('aria-label', liked ? 'Quitar me gusta' : 'Me gusta');
    }

    _setEventListeners() {
        this._likeButton.addEventListener('click', (event) => this._handleLike(event));

        this._deleteButton.addEventListener('click', (event) => {
            event.stopPropagation();
            this._handleDeleteClick(this);
        });

        this._element.addEventListener('click', () => this._handleCardClick(this._member));
    }

    getMember() {
        return this._member;
    }

    remove() {
        this._element.remove();
        this._element = null;
    }

    generateCard() {
        this._element = this._getTemplate();
        this._likeButton = this._element.querySelector('.card__like');
        this._deleteButton = this._element.querySelector('.card__delete');

        const image = this._element.querySelector('.card__image');
        image.src = this._getImageSource();
        image.alt = this._member.title || 'Imagen del post';

        this._element.querySelector('.card__title').textContent = this._member.title || '';
        this._element.querySelector('.card__description').textContent = this._member.description || '';

        this._setEventListeners();

        return this._element;
    }
}

export default Card;
