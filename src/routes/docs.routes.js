import { Router } from "express";
import { openApiDocument } from "../docs/openapi.js";

const router = Router();

router.get("/api-docs.json", (req, res) => {
  res.json(openApiDocument);
});

router.get("/api-docs", (req, res) => {
  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>API Docs</title>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui.css"
    />
    <style>
      body { margin: 0; background: #f5f5f5; }
      #swagger-ui { max-width: 1200px; margin: 0 auto; }
    </style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      SwaggerUIBundle({
        url: "/api-docs.json",
        dom_id: "#swagger-ui"
      });
    </script>
  </body>
</html>`);
});

export default router;
