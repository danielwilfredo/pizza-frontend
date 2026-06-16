import { Link } from "react-router-dom";
import { useCustomerOrders } from "../hooks/useCustomerOrders";

function Orders() {
  const { orders, loading, error, refetch } = useCustomerOrders();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <section className="mx-auto w-full max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-full bg-amber-50 px-4 py-1 text-sm font-medium text-amber-900">
              Historial de órdenes
            </span>
            <div className="space-y-2">
              <h1 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Tus pedidos anteriores
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Esta vista consume los carritos guardados en el backend y
                muestra solo los que pertenecen a tu sesión activa.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/carrito"
              className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Ir al carrito
            </Link>
            <button
              type="button"
              onClick={refetch}
              className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-amber-300 hover:text-amber-900"
            >
              Recargar historial
            </button>
          </div>
        </header>

        {loading ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-sm font-medium text-slate-500">
            Cargando historial...
          </div>
        ) : error ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-sm font-medium text-slate-500">
            Aún no tienes órdenes registradas.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <article
                key={order._id}
                className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-amber-700">
                      Orden {order.status || "sin estado"}
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-slate-950">
                      Pedido #{order._id.slice(-6).toUpperCase()}
                    </h2>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm text-slate-500">Fecha</p>
                    <p className="font-semibold text-slate-900">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString("es-CO", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          })
                        : "Sin fecha"}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-start">
                  <div className="space-y-3">
                    {Array.isArray(order.products) &&
                    order.products.length > 0 ? (
                      order.products.map((product) => (
                        <div
                          key={`${order._id}-${product.productId?._id || product.productId}`}
                          className="flex flex-col gap-2 rounded-2xl bg-slate-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div>
                            <p className="font-semibold text-slate-950">
                              {product.productId?.name || "Pizza"}
                            </p>
                            <p className="text-sm text-slate-500">
                              Cantidad: {product.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-slate-900">
                            Subtotal: $
                            {Number(product.subtotal || 0).toFixed(2)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500">
                        No hay productos para mostrar en esta orden.
                      </p>
                    )}
                  </div>

                  <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-64">
                    <p className="text-sm text-slate-500">Total</p>
                    <p className="mt-1 text-2xl font-black text-slate-950">
                      ${Number(order.total || 0).toFixed(2)}
                    </p>
                  </aside>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Orders;
