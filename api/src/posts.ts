import { Hono } from 'hono'

const postRoutes = new Hono();


postRoutes.get("/posts", c => {
    return c.json(posts);
});

postRoutes.get("/posts/:id", c => {
    const id = parseInt(c.req.param("id"));

    const post = posts.find( p => p.id === id);
    
    if (post)
        return c.json(post);
    return c.json({
        error: "Post not found",
    }, 404);

});

postRoutes.delete("/posts/:id", c => {
    const id = parseInt(c.req.param("id"));

    const postIdx = posts.findIndex( p => p.id === id );

    if (postIdx === -1){
        return c.json({
            error: "Post not found",
        }, 404);
    }

    const deletedPost = posts.splice(postIdx, 1)[0];

    return c.json(deletedPost);
});

postRoutes.post("/posts", async c => {
    const body = await c.req.json();

    const { content } = body;

    const newPost : PostType = {
        id: nextPostId++,
        content,
        date: new Date().getTime(),
    };

    posts.push(newPost);

    return c.json(newPost);
});

postRoutes.patch("/posts/:id", async c => {
    const body = await c.req.json();

    const { content } = body;

    const id = parseInt(c.req.param("id"));

    const postIdx = posts.findIndex( p => p.id === id );

    if (postIdx === -1){
        return c.json({
            error: "Post not found",
        }, 404);
    }

    posts[postIdx] = {
        ...posts[postIdx],
        content
    };

    return c.json(posts[postIdx]);

});
  


type PostType = {
    id: number;
    content: string;
    date: number;
}

const posts: PostType[] = [
    {
        id: 1,
        content: "Do only what only you can do.",
        date: Date.parse("2024-06-24T12:00:00Z"),
    },
    {
        id: 2,
        content: "Elegance is not a dispensable luxury but a factor that decides between success and failure.",
        date: Date.parse("2024-06-25T12:00:00Z"),
    },
    {
        id: 3,
        content: "The question of whether computers can think is like the question of whether submarines can swim.",
        date: Date.parse("2024-06-26T12:00:00Z"),
    },
    {
        id: 4,
        content: "This is a demo!",
        date: Date.parse("2024-06-26T12:00:00Z"),
    }

];

let nextPostId = 5;





export default postRoutes;