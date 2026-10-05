import { QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useMatches,
  type RouteObject,
} from "react-router";

import Cadastro from "@/pages/cadastro";
import AnalyticsCompleto from "@/pages/dashboard/analytics-completo";
import DashboardEstudante from "@/pages/dashboard/dashboard-estudante";
import DashboardProfessor from "@/pages/dashboard/dashboard-professor";
import EstudarBaralho from "@/pages/dashboard/estudar-baralho";
import Home from "@/pages/home";
import Login from "@/pages/login";
import RecuperarSenha from "@/pages/recuperar-senha";
import { queryClient } from "@/services/api";

type PageLayout = "centered" | "auth" | "dashboard" | "study";

type PageHandle = {
  layout: PageLayout;
};

const pageLayouts: Record<
  PageLayout,
  { shell: string; container: string }
> = {
  centered: {
    shell: "bg-[#f8f7fb]",
    container:
      "grid min-h-dvh w-full place-items-center px-4 py-10 [&>main]:grid [&>main]:place-items-center",
  },
  auth: {
    shell: "bg-[#f8f7fb]",
    container: "grid min-h-dvh w-full",
  },
  dashboard: {
    shell: "bg-[#faf9fd]",
    container:
      "grid min-h-dvh w-full [&>*>main]:mx-auto [&>*>main]:max-w-7xl",
  },
  study: {
    shell: "bg-[#f2eefb]",
    container:
      "grid min-h-dvh w-full [&>main]:mx-auto [&>main]:max-w-6xl [&>*>main]:mx-auto [&>*>main]:max-w-6xl",
  },
};

function AppContainer() {
  const matches = useMatches();
  const currentHandle = matches.at(-1)?.handle as PageHandle | undefined;
  const layout = currentHandle?.layout ?? "dashboard";
  const pageLayout = pageLayouts[layout];

  return (
    <div className={`min-h-dvh w-full text-slate-950 ${pageLayout.shell}`}>
      <div className={pageLayout.container}>
        <Outlet />
      </div>
    </div>
  );
}

const pages: RouteObject[] = [
  { index: true, element: <Home />, handle: { layout: "centered" } },
  { path: "login", element: <Login />, handle: { layout: "auth" } },
  { path: "cadastro", element: <Cadastro />, handle: { layout: "auth" } },
  {
    path: "recuperar-senha",
    element: <RecuperarSenha />,
    handle: { layout: "auth" },
  },
  {
    path: "dashboard-estudante",
    element: <DashboardEstudante />,
    handle: { layout: "dashboard" },
  },
  {
    path: "dashboard-estudante/baralho/:baralhoId",
    element: <EstudarBaralho />,
    handle: { layout: "study" },
  },
  {
    path: "dashboard-professor",
    element: <DashboardProfessor />,
    handle: { layout: "dashboard" },
  },
  {
    path: "dashboard-professor/analytics-completo",
    element: <AnalyticsCompleto />,
    handle: { layout: "dashboard" },
  },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppContainer />,
    children: pages,
  },
]);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
