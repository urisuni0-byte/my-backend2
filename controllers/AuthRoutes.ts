// src/controllers/AuthRoutes.ts
    import { Request, Response } from 'express';
    import UserModel, { User } from '../models/user';

    class ErrorResponse {
        constructor(public code: number, public message: string) {}
    }

export class AuthRoutes {
  static login = async (req: Request, res: Response) => {
    const { id, password } = req.body;

    if (!id) {
      res.status(400).send(new ErrorResponse(-301, 'Id required'));

      return;
    }

    if (!password) {
      res.status(400).send(new ErrorResponse(-302, 'Password required'));

      return;
    }
    try {
      const user: User | null = await UserModel.findOne({ id, password });

      if (!user) {
        res.status(404).send(new ErrorResponse(-404, 'User not found'));
        return;
      }
      res.status(200).json({
        msg: 'User Login Success',
        userId: user.id,
      });
    } catch (err: unknown) {
      res.status(500).send(new ErrorResponse(-1, 'Internal server Error'));
    }
  };
}