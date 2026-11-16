import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LayoutPrincipal from '../components/layout/LayoutPrincipal';
import LayoutAuth from '../components/layout/LayoutAuth';
import RutaPrivada from '../components/auth/RutaPrivada';

// Páginas públicas
import Inicio from '../pages/Inicio';
import Menu from '../pages/Menu';
import Nosotros from '../pages/Nosotros';
import Reservas from '../pages/Reservas';
import Contacto from '../pages/Contacto';
import Checkout from '../pages/Checkout';
import NotFound from '../pages/NotFound';

// Auth (layout propio)
import Login from '../pages/Login';
import Registro from '../pages/Registro';

// Páginas privadas (usuario)
import MiPerfil from '../pages/MiPerfil';

// Páginas admin
import AdminLayout from '../pages/admin/AdminLayout';
import Dashboard from '../pages/admin/Dashboard';
import AdminProductos from '../pages/admin/AdminProductos';
import AdminPedidos from '../pages/admin/AdminPedidos';
import AdminReservas from '../pages/admin/AdminReservas';
import AdminUsuarios from '../pages/admin/AdminUsuarios';
import AdminPromociones from '../pages/admin/AdminPromociones';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ============ AUTH (layout limpio) ============ */}
        <Route element={<LayoutAuth />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>

        {/* ============ SITIO PÚBLICO (navbar + footer) ============ */}
        <Route element={<LayoutPrincipal />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Rutas protegidas (cliente logueado) */}
          <Route element={<RutaPrivada />}>
            <Route path="/mi-perfil" element={<MiPerfil />} />
            <Route path="/checkout" element={<Checkout />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* ============ ADMIN (layout propio) ============ */}
        <Route element={<RutaPrivada soloAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="productos" element={<AdminProductos />} />
            <Route path="pedidos" element={<AdminPedidos />} />
            <Route path="reservas" element={<AdminReservas />} />
            <Route path="usuarios" element={<AdminUsuarios />} />
            <Route path="promociones" element={<AdminPromociones />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
