import { UserModel } from '../models/UserModel';

export class UserController {
  constructor() {
    this.model = new UserModel();
  }

  async getUsers() {
    try {
      const usuarios = await this.model.fetchUsuarios();
      return usuarios;
    } catch (error) {
      console.error('Error en el controlador:', error);
      throw error;
    }
  }
}
