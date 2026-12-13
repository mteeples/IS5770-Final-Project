# Question 12: Documentation Site for API

## Library

**swagger** ([swagger-ui-express](https://www.npmjs.com/package/swagger-ui-express) and [swagger-jsdoc](https://www.npmjs.com/package/swagger-jsdoc))

## What it does in the app

There is a new route `/api/docs` that renders an interactive documentation site for the API. You can even run the actual operations directly from the documentation site.

## Why I picked it

It is so much easier to work with APIs when there is good documentation. I had read about how FastAPI generates a similar documentation site out of the box, so I figured there was probably a straightforward way to do it in express.

## Files that use it

- `routes/API.js`: Configure swagger. First we tell `swagger-jsdoc` where to look for the comments documenting the routes and additional information to be rendered on the documentation site:

    ```js
    const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: "3.0.0",
        info: {
        title: "Wasatch Gear Library",
        version: "1.0.0",
        },
    },
    apis: [path.join(__dirname, "GearAPI.js")],
    });
    ```
    Then, we define a new route, using the swaggerUi middleware and pointing to the directions we indicated above.

    ```js
    router.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    ```

- `routes/GearAPI.js`: The comments before each of the routes give `swagger-jsdoc` the information it needs to render the route documentation components.
- `package.json`: `swagger-ui-express` and `swagger-jsdoc` are listed under dependencies.

## Documentation I read

- https://www.npmjs.com/package/swagger-ui-express#usage For the boilerplate code used to configure the docs in `API.js`
- https://www.npmjs.com/package/swagger-express#read-from-jsdoc Shows a good example of what the documentation comments should look like. I also checked the [OpenAPI Specs](https://swagger.io/specification/v3.2/), but those were very intimidating, so I also asked AI for some examples.

- I watched most of this [youtube video](https://www.youtube.com/watch?v=eiSem0cqaN0) which was also helpful.
