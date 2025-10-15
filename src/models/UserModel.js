export class UserModel {
  async fetchUsuarios() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      return await response.json();
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      return [];
    }
  }
}
