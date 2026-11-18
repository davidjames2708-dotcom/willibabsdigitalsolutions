import { NextResponse } from "next/server";

export function middleware(request) {
  const { nextUrl } = request;

  // Older package-button links use /contact?project=. Route those service
  // requests to the dedicated order page while leaving the Contact form and
  // its normal direct visits untouched.
  if (nextUrl.pathname === "/contact" && nextUrl.searchParams.has("project")) {
    const orderUrl = nextUrl.clone();
    const project = orderUrl.searchParams.get("project") || "Willibabs service";
    orderUrl.pathname = "/order";
    orderUrl.search = "";
    orderUrl.searchParams.set("title", project);
    orderUrl.searchParams.set("package", "Selected package");
    orderUrl.searchParams.set("price", "To be confirmed");
    orderUrl.searchParams.set("delivery", "To be confirmed");
    return NextResponse.redirect(orderUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/contact"],
};
