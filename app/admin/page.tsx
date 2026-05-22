"use client";

import { useEffect, useState } from "react";

import {
  RedirectToSignIn,
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  Search,
  Plus,
  Upload,
  Pencil,
  Trash2,
  MessageCircle,
  PackageCheck,
  Clock3,
  Loader2,
  Wallet,
} from "lucide-react";

// =========================
// TYPES
// =========================
interface OrderType {
  _id: string;
  orderId: string;
  customerName: string;
  phone: string;
  product: string;
  quantity: number;
  amount: number;
  paid: number;
  remaining: number;
  status: string;
  design?: string;
  createdAt: string;
}

export default function AdminPage() {

  // =========================
  // AUTH
  // =========================
  const {
    isLoaded,
    isSignedIn,
    user,
  } = useUser();

  // =========================
  // ALLOWED ADMINS
  // =========================
  const allowedEmails = [
    "hello.printeda@gmail.com",
  ];

  // =========================
  // STATES
  // =========================
  const [orders, setOrders] =
    useState<OrderType[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [creating, setCreating] =
    useState(false);

  // =========================
  // FORM
  // =========================
  const [formData, setFormData] =
    useState({
      customerName: "",
      phone: "",
      product: "",
      quantity: 1,
      amount: 0,
      paid: 0,
      status: "Order Received",
    });

  // =========================
  // FETCH ORDERS
  // =========================
  const fetchOrders = async () => {

    try {

      setLoading(true);

      const response =
        await fetch(
          "/api/orders",
          {
            cache: "no-store",
          }
        );

      const data =
        await response.json();

      if (data.success) {

        setOrders(
          data.orders || []
        );
      }

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {

    if (
      isLoaded &&
      isSignedIn
    ) {

      fetchOrders();

    }

  }, [
    isLoaded,
    isSignedIn,
  ]);

  // =========================
  // CREATE ORDER
  // =========================
  const createOrder = async () => {

    try {

      setCreating(true);

      const orderId =
        `PRT-${Math.floor(
          100000 +
          Math.random() * 900000
        )}`;

      const remaining =
        Number(formData.amount) -
        Number(formData.paid);

      const response =
        await fetch(
          "/api/orders",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({

              orderId,

              customerName:
                formData.customerName,

              phone:
                formData.phone,

              product:
                formData.product,

              quantity:
                Number(
                  formData.quantity
                ),

              amount:
                Number(
                  formData.amount
                ),

              paid:
                Number(
                  formData.paid
                ),

              remaining,

              status:
                "Order Received",

              design: "",
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {

        alert(
          data.message ||
          "Failed To Create Order"
        );

        return;
      }

      alert(
        "Order Created 🚀"
      );

      setShowModal(false);

      setFormData({
        customerName: "",
        phone: "",
        product: "",
        quantity: 1,
        amount: 0,
        paid: 0,
        status: "Order Received",
      });

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert(
        "Something Went Wrong"
      );

    } finally {

      setCreating(false);

    }
  };

  // =========================
  // UPDATE STATUS
  // =========================
  const updateStatus = async (
    order: OrderType,
    status: string
  ) => {

    try {

      const response =
        await fetch(
          `/api/orders/${order._id}`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              status,
            }),
          }
        );

      const data =
        await response.json();

      if (data.success) {

        fetchOrders();

      }

    } catch (error) {

      console.log(error);

    }
  };

  // =========================
  // DELETE ORDER
  // =========================
  const deleteOrder = async (
    id: string
  ) => {

    const confirmDelete =
      confirm(
        "Delete this order?"
      );

    if (!confirmDelete) return;

    try {

      const response =
        await fetch(
          `/api/orders/${id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (data.success) {

        fetchOrders();

      }

    } catch (error) {

      console.log(error);

    }
  };

  // =========================
  // FILTERED ORDERS
  // =========================
  const filteredOrders =
    orders.filter((order) => {

      const matchesSearch =

        order.customerName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        order.orderId
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        order.phone.includes(
          search
        );

      const matchesStatus =

        statusFilter === "All"
          ? true
          : order.status ===
            statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  // =========================
  // STATS
  // =========================
  const totalRevenue =
    orders.reduce(
      (
        acc,
        order
      ) =>
        acc + order.amount,
      0
    );

  const totalPaid =
    orders.reduce(
      (
        acc,
        order
      ) =>
        acc + order.paid,
      0
    );

  const totalRemaining =
    orders.reduce(
      (
        acc,
        order
      ) =>
        acc +
        order.remaining,
      0
    );

  // =========================
  // LOADING
  // =========================
  if (!isLoaded) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <Loader2 className="animate-spin" />

      </div>
    );
  }

  // =========================
  // LOGIN CHECK
  // =========================
  if (!isSignedIn) {

    return (
      <RedirectToSignIn />
    );
  }

  // =========================
  // ACCESS CHECK
  // =========================
  if (
    !allowedEmails.includes(
      user?.primaryEmailAddress
        ?.emailAddress || ""
    )
  ) {

    return (

      <div className="min-h-screen bg-black text-white flex items-center justify-center text-4xl font-bold">

        Access Denied ❌

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-zinc-100">

      {/* HEADER */}
      <div className="bg-black text-white px-8 py-6 flex items-center justify-between">

        <div>

          <h1 className="text-5xl font-black">
            Printeda
          </h1>

          <p className="text-zinc-400 mt-1">
            Admin Dashboard
          </p>

        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-white text-black px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition"
          >

            <Plus size={18} />

            Add Order

          </button>

          <UserButton />

        </div>

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-5">

          <div className="bg-white w-full max-w-2xl rounded-[30px] p-8">

            <h2 className="text-4xl font-black mb-8">
              Create Order 🚀
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                placeholder="Customer Name"
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    customerName:
                      e.target.value,
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone:
                      e.target.value,
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Product"
                value={formData.product}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    product:
                      e.target.value,
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    quantity:
                      Number(
                        e.target.value
                      ),
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount:
                      Number(
                        e.target.value
                      ),
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

              <input
                type="number"
                placeholder="Paid"
                value={formData.paid}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    paid:
                      Number(
                        e.target.value
                      ),
                  })
                }
                className="border rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            <div className="flex gap-4 mt-8">

              <button
                onClick={createOrder}
                disabled={creating}
                className="flex-1 bg-black text-white py-4 rounded-2xl font-bold"
              >

                {
                  creating
                    ? "Creating..."
                    : "Create Order"
                }

              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 bg-zinc-200 py-4 rounded-2xl font-bold"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

      {/* BODY */}
      <div className="p-6">

        {/* STATS */}
        <div className="grid md:grid-cols-4 gap-5 mb-6">

          <div className="bg-white rounded-3xl p-6 flex items-center justify-between border">

            <div>

              <p className="text-zinc-500">
                Orders
              </p>

              <h2 className="text-5xl font-black mt-2">
                {orders.length}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

              <PackageCheck className="text-blue-600" />

            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 flex items-center justify-between border">

            <div>

              <p className="text-zinc-500">
                Revenue
              </p>

              <h2 className="text-4xl font-black text-green-600 mt-2">
                ₹ {totalRevenue}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center">

              <Wallet className="text-green-600" />

            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 flex items-center justify-between border">

            <div>

              <p className="text-zinc-500">
                Paid
              </p>

              <h2 className="text-4xl font-black text-blue-600 mt-2">
                ₹ {totalPaid}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

              <Wallet className="text-blue-600" />

            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 flex items-center justify-between border">

            <div>

              <p className="text-zinc-500">
                Remaining
              </p>

              <h2 className="text-4xl font-black text-red-500 mt-2">
                ₹ {totalRemaining}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">

              <Wallet className="text-red-500" />

            </div>

          </div>

        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-3xl p-5 border mb-6 flex flex-col md:flex-row gap-4">

          <div className="flex items-center gap-3 bg-zinc-100 rounded-2xl px-5 flex-1">

            <Search className="text-zinc-500" />

            <input
              type="text"
              placeholder="Search customer, order or phone..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="w-full bg-transparent outline-none py-4"
            />

          </div>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="border rounded-2xl px-5 py-4"
          >

            <option value="All">
              All Status
            </option>

            <option value="Order Received">
              Order Received
            </option>

            <option value="Processing">
              Processing
            </option>

            <option value="Ready">
              Ready
            </option>

            <option value="Completed">
              Completed
            </option>

          </select>

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-3xl overflow-hidden border">

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px]">

              <thead className="bg-zinc-50 border-b">

                <tr className="text-left">

                  <th className="px-6 py-5">
                    Order
                  </th>

                  <th>
                    Customer
                  </th>

                  <th>
                    Product
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Paid
                  </th>

                  <th>
                    Remaining
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Design
                  </th>

                  <th>
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredOrders.map(
                  (order) => (

                    <tr
                      key={order._id}
                      className="border-b"
                    >

                      <td className="px-6 py-5">

                        <p className="text-zinc-500 text-sm">
                          Order ID
                        </p>

                        <h2 className="font-black text-3xl">
                          {order.orderId}
                        </h2>

                      </td>

                      <td>

                        <h2 className="font-bold text-xl">
                          {order.customerName}
                        </h2>

                        <p className="text-zinc-500">
                          {order.phone}
                        </p>

                      </td>

                      <td className="font-semibold text-lg">
                        {order.product}
                      </td>

                      <td className="font-bold">
                        ₹ {order.amount}
                      </td>

                      <td className="font-bold text-green-600">
                        ₹ {order.paid}
                      </td>

                      <td className="font-bold text-red-500">
                        ₹ {order.remaining}
                      </td>

                      <td>

                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(
                              order,
                              e.target.value
                            )
                          }
                          className="border rounded-2xl px-4 py-3"
                        >

                          <option>
                            Order Received
                          </option>

                          <option>
                            Processing
                          </option>

                          <option>
                            Ready
                          </option>

                          <option>
                            Completed
                          </option>

                        </select>

                      </td>

                      <td>

                        {order.design ? (

                          <a
                            href={order.design}
                            target="_blank"
                            className="w-12 h-12 rounded-2xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition"
                          >

                            <Upload size={20} />

                          </a>

                        ) : (

                          <label className="w-12 h-12 rounded-2xl bg-purple-100 hover:bg-purple-200 text-purple-700 flex items-center justify-center cursor-pointer transition">

                            <Upload size={20} />

                            <input
                              type="file"
                              hidden

                              onChange={async (e) => {

                                const file =
                                  e.target
                                    .files?.[0];

                                if (!file)
                                  return;

                                const formData =
                                  new FormData();

                                formData.append(
                                  "file",
                                  file
                                );

                                formData.append(
                                  "orderId",
                                  order.orderId
                                );

                                try {

                                  const response =
                                    await fetch(
                                      "/api/upload-design",
                                      {
                                        method:
                                          "POST",

                                        body:
                                          formData,
                                      }
                                    );

                                  const data =
                                    await response.json();

                                  if (
                                    data.success
                                  ) {

                                    fetchOrders();

                                  } else {

                                    alert(
                                      data.message
                                    );
                                  }

                                } catch (error) {

                                  console.log(
                                    error
                                  );

                                }
                              }}
                            />

                          </label>
                        )}

                      </td>

                      <td>

                        <div className="flex items-center gap-3">

                          {/* EDIT */}
                          <button className="w-11 h-11 rounded-2xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center">

                            <Pencil size={18} />

                          </button>

                          {/* WHATSAPP */}
                          <a
                            href={`https://wa.me/91${order.phone}`}
                            target="_blank"
                            className="w-11 h-11 rounded-2xl bg-green-100 hover:bg-green-200 text-green-700 flex items-center justify-center"
                          >

                            <MessageCircle size={18} />

                          </a>

                          {/* DELETE */}
                          <button
                            onClick={() =>
                              deleteOrder(
                                order._id
                              )
                            }
                            className="w-11 h-11 rounded-2xl bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center"
                          >

                            <Trash2 size={18} />

                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}