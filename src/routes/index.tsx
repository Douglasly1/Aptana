import { createBrowserRouter } from "react-router";

import Home from "@/pages/home";
import Login from "@/pages/login";
import Cadastro from "@/pages/cadastro";
import RecuperarSenha from "@/pages/recuperar-senha";
import DashboardEstudante from "@/pages/dashboard/dashboard-estudante";
import EstudarBaralho from "@/pages/dashboard/estudar-baralho";
import DashboardProfessor from "@/pages/dashboard/dashboard-professor";
import AnalyticsCompleto from "@/pages/dashboard/analytics-completo";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/cadastro",
    element: <Cadastro />,
  },
  {
    path: "/recuperar-senha",
    element: <RecuperarSenha />,
  },
  {
    path: "/dashboard-estudante",
    element: <DashboardEstudante />,
  },
  {
    path: "/dashboard-estudante/baralho/:baralhoId",
    element: <EstudarBaralho />,
  },
  {
    path: "/dashboard-professor",
    element: <DashboardProfessor />,
  },
  {
    path: "/dashboard-professor/analytics-completo",
    element: <AnalyticsCompleto />,
  },
]);
