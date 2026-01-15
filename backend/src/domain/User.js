export class User {
    constructor(id, email, password, name) {
        this.id = id;
        this.email = email;
        this.password = password; // Hashed ideally
        this.name = name;
    }

    isValid() {
        return this.email && this.email.includes('@');
    }
}
