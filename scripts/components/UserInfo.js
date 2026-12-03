class UserInfo {
    constructor(selector) {
        this._selector = selector;
        this._element = document.querySelector(this._selector);
        this._userName = this._element.querySelector('.top__user-name h1');
        this._userInfo = this._element.querySelector('.top__user-description');
    }

    getUserInfo() {
        return {
            username: this._userName.textContent.trim(),
            description: this._userInfo.textContent.trim()
        };
    }

    setUserInfo(name, info) {
        this._userName.textContent = name;
        this._userInfo.textContent = info;
    }
}

export default UserInfo;
