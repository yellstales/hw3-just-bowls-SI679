import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import http from 'http';
import path from 'path';

import { productRouter } from './routes/productRoutes.js';
import { customerRouter } from './routes/customerRoutes.js';
import { productService } from './services/productService.js';
import { socket } from './socket/clientUpdate.js';


dotenv.config();

const serverPath = process.env.SERVER_DIR || import.meta.dirname;

const app = express();
const server = http.createServer(app);
socket.initSocket(server);

const port = 6790;

app.use(express.json());
app.use(cors());
app.use(express.static('static'));


app.use('/api/products', productRouter); // adding '/api' to routes
app.use('/api/customers', customerRouter);

app.use(
  express.static(
    path.join(
      serverPath, 'jb-client/build')
));
app.get('/', (req, res) => {
  res.sendFile(
    path.join(
      serverPath, 'jb-client/build/index.html'));
});

productService.watchProducts();

server.listen(port);
