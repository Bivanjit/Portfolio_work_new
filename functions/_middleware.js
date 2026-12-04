export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Keep the former Pages hostname as a permanent, path-preserving redirect.
  if (url.hostname === "khabarmanch.pages.dev") {
    url.hostname = "khabarmanch.bronaxis.in";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
