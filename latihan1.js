class User {
    #password; 

    constructor(password) {
        this.#password = password;
    }

    checkPassword(input) {
        if (input === this.#password) {
            console.log("Benar");
        } else {
            console.log("Salah");
        }
    }
}

const user1 = new User("rahasia123");

user1.checkPassword("rahasia123"); 
user1.checkPassword("salahpassword"); 