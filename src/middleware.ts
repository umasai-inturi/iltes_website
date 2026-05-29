import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/course-player/:path*",
    "/mock-test/:path*",
    "/results/:path*",
  ],
};
