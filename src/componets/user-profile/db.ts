export class DB {
    users = [
        {
            id: 1,
            name: 'Danna Michelle Garcia Moreno',
            age: 21,
            email: '22690505@gmail.com'
        },
        {
            id: 2,
            name: 'Luis Angel Hernandez Erreguin',
            age: 20,
            email: '22690361@gmail.com'
        },
        {
            id : 3,
            name: 'Obed Gonzalez Pañola',
            age: 23,
            email: '22699879@gmail.com'
        }
    ];

    //contar usuarios
    counUsers() {
        return this.users.length;
    }

    //obtener todos
    getAll() {
        return this.users;
    }

    //buscar por id
    getById(id: number) {
        return this.users.find(u => u.id === id);
    }

    //agregar usuario
    addUser(user: { id: number, name: string, age: number, email: string }) {
        this.users.push(user);
    }

    //eliminar usuario por id
    deleteUser(id: number) {
        this.users = this.users.filter(u => u.id !== id);
    }

    //editar usuario por id
    editUser(id: number, updatedData: Partial<{ name: string, age: number, email: string }>) {
        const user = this.getById(id);
        if (user) {
            if (updatedData.name !== undefined) user.name = updatedData.name;
            if (updatedData.age !== undefined) user.age = updatedData.age;
            if (updatedData.email !== undefined) user.email = updatedData.email;
        }
    }
}
