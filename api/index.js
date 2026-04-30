const handleRequest = require("../server");

module.exports = async (req, res) => {
  const requestUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const routedPath = requestUrl.searchParams.get("__path");

  if (routedPath !== null) {
    requestUrl.searchParams.delete("__path");
    req.url = `/api/${routedPath}${requestUrl.search}`;
  }

  return handleRequest(req, res);
};
