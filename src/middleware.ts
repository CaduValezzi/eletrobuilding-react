
import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const maintenanceMode = process.env.MAINTENANCE_MODE === "true";

  // Se a manutenção estiver desativada, libera o acesso
  if (!maintenanceMode) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Permite acessar a página de manutenção
  if (pathname.startsWith("/manutencao")) {
    return NextResponse.next();
  }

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
