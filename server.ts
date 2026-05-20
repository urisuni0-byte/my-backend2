
import mongoose from 'mongoose';
import app from './app';

const port = 3000;

// 💡 여기에 MongoDB Atlas에서 복사한 주소를 넣으세요.
// <password> 부분은 설정하신 데이터베이스 비밀번호로 바꿔야 합니다.
const MONGO_URI = 'mongodb://urisuni0:urisuni33@ac-ccidndw-shard-00-00.rz4wczs.mongodb.net:27017,ac-ccidndw-shard-00-01.rz4wczs.mongodb.net:27017,ac-ccidndw-shard-00-02.rz4wczs.mongodb.net:27017/ex2?ssl=true&authSource=admin&retryWrites=true&w=majority';

mongoose.connect(MONGO_URI).then(() => {
  console.log('Connected to MongoDB Atlas');
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}).catch((err) => {
  // 🔧 추가: DB 연결에 실패했을 때 원인을 알려주는 에러 처리기
  console.error('MongoDB connection error:', err);
});