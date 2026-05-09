import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
// swagger documentation
import swaggerUi from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc'
import {options} from './swaggerOptions'
import taskRoutes from './routes/task.routes';

const app = express();
app.set('port', process.env.PORT || 3000);
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

const specs = swaggerJsDoc(options);

app.use(taskRoutes);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));
export default app;
