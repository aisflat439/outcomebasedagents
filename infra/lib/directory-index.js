function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri.length > 1 && uri.endsWith("/")) {
    request.uri = uri + "index.html";
  } else if (uri !== "/" && !uri.split("/").pop().includes(".")) {
    request.uri = uri + "/index.html";
  }

  return request;
}
