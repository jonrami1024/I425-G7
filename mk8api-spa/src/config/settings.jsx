/*
Name: Angel Avila
Date: 11/24/26
File: settings.jsx
Description:
*/

const settings = {
    baseApiUrl: "http://127.0.0.1:8000",
    characterImageUrl: "static",
    kartImageURL: "static",
    RoleGroups: {
        "BasicUser": [1, 2, 3, 4],
        "UserManager": [1, 2],
        "AdvancedUser": [1, 3],
        "Admin": [1],
        }
};

export default settings;