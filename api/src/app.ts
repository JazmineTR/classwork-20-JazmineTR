import { Hono } from 'hono'
import postRoutes from './posts.js';

const app = new Hono();

app.get('/', (c) => {
    return c.text('Hello FSJS!')
});


app.route("/", postRoutes);

export default app;