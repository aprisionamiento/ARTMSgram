class Api {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this._headers = { "Content-Type": "application/json" };
    }

    _checkResponse(res) {
        if (!res.ok) {
            return Promise.reject(`Error: ${res.status}`);
        }
        return res.json();
    }

    getCards() {
        return fetch(`${this.baseUrl}/cards`).then((res) => this._checkResponse(res));
    }

    addCard({ title, image, description }) {
        return fetch(`${this.baseUrl}/cards`, {
            method: "POST",
            headers: this._headers,
            body: JSON.stringify({ title, link: image, description }),
        }).then((res) => {
            console.log(`${res.status} - Post added successfully.`);
            return this._checkResponse(res);
        });
    }

    // DELETE /cards/:id
    deleteCard(id) {
        return fetch(`${this.baseUrl}/cards/${id}`, {
            method: "DELETE",
        }).then((res) => {
            console.log(`${res.status} - Post deleted successfully.`);
            return this._checkResponse(res);
        });
    }
}