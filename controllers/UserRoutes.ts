// src/controllers/UserRoutes.ts
    import { Request, Response } from 'express';
    import UserModel , { User } from '../models/user'; 

    class ErrorResponse {
      constructor(public code: number, public message: string) {}
    }

    export const UserRoutes = {
      register: async (req: Request, res: Response): Promise<any> => {
        try {
          // 1. Postman(Body)에서 보낸 데이터 받기
          const { id, password, name } = req.body;
          
          // 2. 아이디 중복 체크
          const existingUser = await UserModel.findOne({ id });
          if (existingUser) {
            return res.status(400).json({ message: '이미 존재하는 아이디입니다.' });
          }

          // 3. 새 유저 생성 및 DB 저장
          const newUser = new UserModel({ id, password, name });
          await newUser.save();

          // 4. 성공 응답 보내기
          res.status(201).json({ message: '회원가입 성공!', user: newUser });
        } catch (error) {
          res.status(500).json({ message: '서버 에러 발생', error });
        }
      },
      
    updateUser : async (req: Request, res: Response): Promise<void> => {
    const { id, name } = req.body;

    if (!id && !name) {
      res.status(400).send(new ErrorResponse(-341, 'id and name required'));
      return;
    }
    try {
      const mongoSession = await UserModel.startSession();
      mongoSession.startTransaction();

      try {
        const Userupdate: User | null = await UserModel.findOneAndUpdate(
          { id },
          { name },
          { runValidators: true, new: true },
        );

        if (!Userupdate) {
          await mongoSession.abortTransaction();
          res.status(404).send(new ErrorResponse(404, 'User not found'));
        } else {
          await mongoSession.commitTransaction();
          res.status(200).json({
            msg: 'name changed',
            name: Userupdate.name,
          });
        }
      } catch (error: unknown) {
        await mongoSession.abortTransaction();
        res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
      } finally {
        mongoSession.endSession();
      }
    } catch (error: unknown) {
      res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
    }
  },
  deleteUser : async (req: Request, res: Response): Promise<void> =>{
    const { id } = req.body;
    try {
      const mongoSession = await UserModel.startSession();
      mongoSession.startTransaction();

      const user: User | null = await UserModel.findOne({ id });

      if (!user) {
        res.status(404).send(new ErrorResponse(-341, 'User not found'));
        return;
      }
      try {
        const deleteUser = await UserModel.findOneAndDelete({ id });
        if (!deleteUser) {
          await mongoSession.abortTransaction();
          res.status(404).send(new ErrorResponse(404, 'User not found'));
        }
        await mongoSession.commitTransaction();
        res.status(200).send({ msg: 'user deleted' });
      } catch (error: unknown) {
        res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
      } finally {
        mongoSession.endSession();
      }
    } catch (error: unknown) {
      res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
    }
  }
}; 