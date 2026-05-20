"use client";

import { useEffect, useState } from "react";

import {
  RedirectToSignIn,
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  Search,
  Upload,
  Eye,
  Plus,
  Download,
  Trash2,
  Package2,
  Loader2,
  CheckCircle2,
  Clock3,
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

export default function StaffPage() {

  // =========================
  // CLERK AUTH
  // =========================
  const {
    isLoaded,
    isSignedIn,
    user,
  } = useUser();

  // =========================
  // ALLOWED EMAILS
  // =========================
  const allowedEmails = [
    "hello.printeda@gmail.com",
    "staff.printeda@gmail.com",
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

  const [formData, setFormData] =
    useState({
      customerName: "",
      phone: "",
      product: "",
      quantity: 1,
      amount: 0,
      paid: 0,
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
  // LOAD ORDERS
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
        "Order Created Successfully 🚀"
      );

      setShowModal(false);

      setFormData({
        customerName: "",
        phone: "",
        product: "",
        quantity: 1,
        amount: 0,
        paid: 0,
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
  // FILTER ORDERS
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
  // LOADING
  // =========================
  if (!isLoaded) {

    return (

      <div className="min-h-screen flex items-center justify-center text-4xl font-bold">

        Loading...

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

      <div className="min-h-screen bg-black text-white flex items-center justify-center">

        <h1 className="text-5xl font-bold">

          Access Denied ❌

        </h1>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-zinc-100">

      {/* TOPBAR */}
      <div className="bg-black text-white border-b border-zinc-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold tracking-tight">

              Printeda Staff Panel

            </h1>

            <p className="text-zinc-400 text-sm mt-1">

              Manage Orders & Designs

            </p>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                setShowModal(true)
              }
              className="h-11 px-5 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-all flex items-center gap-2"
            >

              <Plus size={18} />

              Add Order

            </button>

            <UserButton />

          </div>

        </div>

      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto p-5">

        {/* SEARCH */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-4 mb-5">

          <div className="flex flex-col md:flex-row gap-4">

            <div className="flex items-center gap-3 flex-1 bg-zinc-100 rounded-xl px-4">

              <Search
                size={18}
                className="text-zinc-500"
              />

              <input
                type="text"
                placeholder="Search customer, order or phone..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full bg-transparent outline-none py-3 text-sm"
              />

            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="h-12 px-4 rounded-xl border border-zinc-200 bg-white text-sm font-medium outline-none"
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

        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">

          <div className="bg-white border border-zinc-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 text-sm">
                  Total Orders
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {orders.length}
                </h2>

              </div>

              <div className="bg-blue-100 p-3 rounded-xl">

                <Package2 className="text-blue-600" />

              </div>

            </div>

          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 text-sm">
                  Processing
                </p>

                <h2 className="text-4xl font-bold text-blue-600 mt-2">

                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Processing"
                    ).length
                  }

                </h2>

              </div>

              <div className="bg-blue-100 p-3 rounded-xl">

                <Loader2 className="text-blue-600" />

              </div>

            </div>

          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 text-sm">
                  Ready
                </p>

                <h2 className="text-4xl font-bold text-purple-600 mt-2">

                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Ready"
                    ).length
                  }

                </h2>

              </div>

              <div className="bg-purple-100 p-3 rounded-xl">

                <Clock3 className="text-purple-600" />

              </div>

            </div>

          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 text-sm">
                  Completed
                </p>

                <h2 className="text-4xl font-bold text-green-600 mt-2">

                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Completed"
                    ).length
                  }

                </h2>

              </div>

              <div className="bg-green-100 p-3 rounded-xl">

                <CheckCircle2 className="text-green-600" />

              </div>

            </div>

          </div>

        </div>

        {/* TABLE */}
        <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">

          {/* HEADER */}
          <div className="grid grid-cols-7 gap-4 px-5 py-4 bg-zinc-50 border-b border-zinc-200 text-sm font-semibold text-zinc-500">

            <div>Order</div>

            <div>Customer</div>

            <div>Product</div>

            <div>Payment</div>

            <div>Status</div>

            <div>Design</div>

            <div>Progress</div>

          </div>

          {/* BODY */}
          {loading ? (

            <div className="p-10 text-center font-semibold">

              Loading...

            </div>

          ) : (

            filteredOrders.map(
              (order) => (

                <div
                  key={order._id}
                  className="grid grid-cols-7 gap-4 px-5 py-5 items-center border-b border-zinc-100 hover:bg-zinc-50 transition-all"
                >

                  {/* ORDER */}
                  <div>

                    <p className="text-xs text-zinc-500">

                      Order ID

                    </p>

                    <h2 className="text-xl font-bold">

                      {order.orderId}

                    </h2>

                  </div>

                  {/* CUSTOMER */}
                  <div>

                    <p className="font-semibold text-lg">

                      {order.customerName}

                    </p>

                    <p className="text-sm text-zinc-500">

                      {order.phone}

                    </p>

                  </div>

                  {/* PRODUCT */}
                  <div>

                    <p className="font-semibold text-lg">

                      {order.product}

                    </p>

                  </div>

                  {/* PAYMENT */}
                  <div>

                    <p className="text-green-600 font-bold text-xl">

                      ₹ {order.paid}

                    </p>

                    <p className="text-sm text-red-500">

                      Remaining ₹ {order.remaining}

                    </p>

                  </div>

                  {/* STATUS */}
                  <div>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order,
                          e.target.value
                        )
                      }
                      className="h-10 px-3 rounded-xl border border-zinc-200 bg-white text-sm font-medium outline-none"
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

                  </div>

                  {/* DESIGN */}
                  <div>

                    <div className="flex flex-wrap gap-2">

                      {/* VIEW */}
                      {order.design && (

                        <a
                          href={order.design}
                          target="_blank"
                          className="h-9 px-3 rounded-lg bg-zinc-900 hover:bg-black text-white text-sm flex items-center gap-2 transition-all"
                        >

                          <Eye size={14} />

                          View

                        </a>
                      )}

                      {/* DOWNLOAD */}
                      {order.design && (

                        <a
                          href={`${order.design}?fl_attachment=true`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-9 px-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-sm flex items-center gap-2 transition-all"
                        >

                          <Download size={14} />

                          Download

                        </a>
                      )}

                      {/* REPLACE / UPLOAD */}
                      <label className="h-9 px-3 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-sm flex items-center gap-2 cursor-pointer transition-all">

                        <Upload size={14} />

                        {
                          order.design
                            ? "Replace"
                            : "Upload"
                        }

                        <input
                          type="file"
                          hidden

                          onChange={async (e) => {

                            const file =
                              e.target.files?.[0];

                            if (!file) return;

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
                                    method: "POST",
                                    body: formData,
                                  }
                                );

                              const data =
                                await response.json();

                              if (
                                data.success
                              ) {

                                alert(
                                  order.design
                                    ? "Design Replaced ✅"
                                    : "Design Uploaded ✅"
                                );

                                fetchOrders();

                              } else {

                                alert(
                                  data.message
                                );
                              }

                            } catch (error: any) {

                              console.log(error);

                              alert(
                                error.message
                              );
                            }
                          }}
                        />

                      </label>

                      {/* DELETE */}
                      {order.design && (

                        <button
                          onClick={async () => {

                            const confirmDelete =
                              confirm(
                                "Delete Design?"
                              );

                            if (
                              !confirmDelete
                            ) return;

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
                                      design: "",
                                    }),
                                  }
                                );

                              const data =
                                await response.json();

                              if (
                                data.success
                              ) {

                                alert(
                                  "Design Deleted ✅"
                                );

                                fetchOrders();

                              } else {

                                alert(
                                  "Delete Failed"
                                );
                              }

                            } catch (error) {

                              console.log(error);

                              alert(
                                "Something went wrong"
                              );
                            }
                          }}
                          className="h-9 px-3 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 text-sm flex items-center gap-2 transition-all"
                        >

                          <Trash2 size={14} />

                          Delete

                        </button>
                      )}

                    </div>

                  </div>

                  {/* PROGRESS */}
                  <div>

                    <div className="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">

                      {order.status}

                    </div>

                  </div>

                </div>
              )
            )
          )}

        </div>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-5">

          <div className="bg-white w-full max-w-2xl rounded-3xl p-8">

            <h2 className="text-3xl font-bold mb-8">

              Create Order

            </h2>

            <div className="grid md:grid-cols-2 gap-4">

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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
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
                className="h-12 px-4 rounded-xl border border-zinc-200 outline-none"
              />

            </div>

            {/* BUTTONS */}
            <div className="flex gap-3 mt-8">

              <button
                onClick={createOrder}
                disabled={creating}
                className="flex-1 h-12 rounded-xl bg-black hover:bg-zinc-800 text-white font-semibold transition-all"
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
                className="flex-1 h-12 rounded-xl bg-zinc-200 hover:bg-zinc-300 font-semibold transition-all"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}