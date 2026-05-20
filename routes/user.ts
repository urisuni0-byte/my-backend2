static register = async (req: Request, res: Response) => {
    const { id, password, name } = req.body;

    if (!id) {
      res.status(400).send(new ErrorResponse(-301, 'Id required'));
      return;
    } else {
      const user: { _id: Types.ObjectId } | null = await UserModel.exists({ id });

      if (user) {
        res.status(400).send(new ErrorResponse(-409, 'Id duplicated'));
        return;
      }
    }

    if (!password) {
      res.status(400).send(new ErrorResponse(-302, 'Password required'));
      return;
    }

    if (!name) {
      res.status(400).send(new ErrorResponse(-304, 'Name required'));
      return;
    }

    const mongoSession = await UserModel.startSession();
    mongoSession.startTransaction();

    try {
      const user: User | null = await new UserModel({
        id,
        password,
        name,
      }).save();
      if (!user) {
        await mongoSession.abortTransaction();
        res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
      } else {
        await mongoSession.commitTransaction();

        res.status(200).json({
          msg: '회원가입이 완료되었습니다.',
          id: user.id,
          name: user.name,
        });
      }
    } catch (err: unknown) {
      await mongoSession.abortTransaction();

      res.status(500).send(new ErrorResponse(-1, 'Internal server error'));
    } finally {
      await mongoSession.endSession();
    }
  };