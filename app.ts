import cors from 'cors';
import express from 'express';

// 💡 주의: 아래 라우터와 미들웨어는 실제 파일 경로에 맞게 꼭 import 해주셔야 에러가 나지 않습니다.
 import { AuthRoutes } from './controllers/AuthRoutes';
 import { UserRoutes } from './controllers/UserRoutes';
// import { MAuth } from './middlewares/MAuth';

const app = express();

app.use(cors());
// 🔧 수정 1: oprion -> options로 오타 수정
//app.options('*', cors()); 
app.use(express.json());
// 🔧 수정 2: urlencoed -> urlencoded로 오타 수정 및 맨 끝에 닫는 괄호 ')' 추가
app.use(express.urlencoded({ extended: false })); 
        
app.post('/login', AuthRoutes.login);
app.post('/register', UserRoutes.register);
app.patch('/user',  UserRoutes.updateUser);
app.delete('/user', UserRoutes.deleteUser);
//app.get('/user/:id', UserRoutes.findUser);

export default app;