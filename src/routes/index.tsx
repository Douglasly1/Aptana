import { createBrowserRouter } from 'react-router'

import Home from '@/pages/home'
import Login from '@/pages/login'
import Cadastro from '@/pages/cadastro'
import RecuperarSenha from '@/pages/recuperar-senha'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/cadastro',
    element: <Cadastro />,
  },
  {
    path: '/recuperar-senha',
    element: <RecuperarSenha />,
  },
])
