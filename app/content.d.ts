// The content build's output for server code. Declared here so TypeScript doesn't infer a
// literal type for the whole book.
declare module "*/content/server.json" {
  const content: import("./server/book").Content;
  export default content;
}

declare module "*/content/web/toc.json" {
  const toc: import("./ui/src/content").Toc;
  export default toc;
}
