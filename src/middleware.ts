import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Permite acessar a página de manutenção
  if (pathname.startsWith("/manutencao")) {
    return NextResponse.next();
  }

  // Redireciona qualquer outra rota
  return NextResponse.redirect(
    new URL("/manutencao", request.url),
    307
  );
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot)$).*)",
  ],
};
