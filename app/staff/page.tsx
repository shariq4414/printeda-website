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
  PackageCheck,
  Clock3,
  CheckCircle2,
  Loader2,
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
      status: "Order Received",
    });

  // =========================
  // STATUS COLORS
  // =========================
  const statusColors: any = {

    "Order Received":
      "bg-yellow-100 text-yellow-700 border-yellow-200",

    Processing:
      "bg-blue-100 text-blue-700 border-blue-200",

    Ready:
      "bg-purple-100 text-purple-700 border-purple-200",

    Completed:
      "bg-green-100 text-green-700 border-green-200",
  };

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

      alert(
        "Failed To Update Status"
      );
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
      <div className="min-h-screen flex items-center justify-center text-5xl font-black">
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

      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

        <h1 className="text-6xl font-black">
          Access Denied ❌
        </h1>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200">

      {/* TOPBAR */}
      <div className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl border-b border-white/10 text-white px-8 py-5">

        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div>

            <h1 className="text-4xl md:text-5xl font-black">
              Printeda Staff Panel
            </h1>

            <p className="text-zinc-400 mt-2">
              Manage Orders & Designs
            </p>

          </div>

          <div className="flex items-center gap-4">

            <button
              onClick={() =>
                setShowModal(true)
              }
              className="bg-white text-black hover:scale-105 transition-all duration-300 px-6 py-3 rounded-2xl font-black flex items-center gap-2 shadow-xl"
            >

              <Plus size={18} />

              Add Order

            </button>

            <UserButton />

          </div>

        </div>

      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto p-6">

        {/* SEARCH */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white p-5 mb-8">

          <div className="flex flex-col md:flex-row gap-4">

            {/* SEARCH */}
            <div className="flex items-center gap-4 flex-1 bg-zinc-100 rounded-2xl px-5">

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
                className="w-full bg-transparent outline-none py-4 text-lg"
              />

            </div>

            {/* FILTER */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="border rounded-2xl px-5 py-4 font-semibold bg-white"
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
        <div className="grid md:grid-cols-4 gap-5 mb-8">

          <div className="bg-white/80 backdrop-blur-xl rounded-[30px] p-6 shadow-xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 font-semibold">
                  Total Orders
                </p>

                <h2 className="text-5xl font-black mt-3">
                  {orders.length}
                </h2>

              </div>

              <div className="bg-blue-100 p-4 rounded-2xl">
                <PackageCheck className="text-blue-600" />
              </div>

            </div>

          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-[30px] p-6 shadow-xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 font-semibold">
                  Processing
                </p>

                <h2 className="text-5xl font-black text-blue-600 mt-3">
                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Processing"
                    ).length
                  }
                </h2>

              </div>

              <div className="bg-blue-100 p-4 rounded-2xl">
                <Loader2 className="text-blue-600" />
              </div>

            </div>

          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-[30px] p-6 shadow-xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 font-semibold">
                  Ready
                </p>

                <h2 className="text-5xl font-black text-purple-600 mt-3">
                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Ready"
                    ).length
                  }
                </h2>

              </div>

              <div className="bg-purple-100 p-4 rounded-2xl">
                <Clock3 className="text-purple-600" />
              </div>

            </div>

          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-[30px] p-6 shadow-xl">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-zinc-500 font-semibold">
                  Completed
                </p>

                <h2 className="text-5xl font-black text-green-600 mt-3">
                  {
                    orders.filter(
                      (o) =>
                        o.status ===
                        "Completed"
                    ).length
                  }
                </h2>

              </div>

              <div className="bg-green-100 p-4 rounded-2xl">
                <CheckCircle2 className="text-green-600" />
              </div>

            </div>

          </div>

        </div>

        {/* ORDERS */}
        <div className="grid gap-6">

          {loading ? (

            <div className="bg-white rounded-[35px] p-20 text-center shadow-xl">

              <h2 className="text-4xl font-black">
                Loading Orders...
              </h2>

            </div>

          ) : filteredOrders.length === 0 ? (

            <div className="bg-white rounded-[35px] p-20 text-center shadow-xl">

              <h2 className="text-4xl font-black">
                No Orders Found
              </h2>

              <p className="text-zinc-500 mt-3 text-lg">
                Try changing search or filter
              </p>

            </div>

          ) : (

            filteredOrders.map(
              (order) => (

                <div
                  key={order._id}
                  className="bg-white/80 backdrop-blur-xl rounded-[32px] border border-white shadow-[0_10px_50px_rgba(0,0,0,0.08)] p-7 hover:scale-[1.01] transition-all duration-300"
                >

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">

                    {/* LEFT */}
                    <div className="grid md:grid-cols-4 gap-8 flex-1">

                      <div>

                        <p className="text-zinc-500 font-semibold">
                          Order ID
                        </p>

                        <h2 className="text-3xl font-black mt-2">
                          {order.orderId}
                        </h2>

                      </div>

                      <div>

                        <p className="text-zinc-500 font-semibold">
                          Customer
                        </p>

                        <h2 className="font-black text-2xl mt-2">
                          {order.customerName}
                        </h2>

                        <p className="text-zinc-500 mt-1">
                          {order.phone}
                        </p>

                      </div>

                      <div>

                        <p className="text-zinc-500 font-semibold">
                          Product
                        </p>

                        <h2 className="font-black text-2xl mt-2">
                          {order.product}
                        </h2>

                      </div>

                      <div>

                        <p className="text-zinc-500 font-semibold">
                          Payment
                        </p>

                        <h2 className="font-black text-2xl text-green-600 mt-2">
                          ₹ {order.paid}
                        </h2>

                        <p className="text-red-500 font-semibold mt-1">
                          Remaining ₹ {order.remaining}
                        </p>

                      </div>

                    </div>

                    {/* STATUS BADGE */}
                    <div
                      className={`px-5 py-3 rounded-full border text-sm font-black w-fit ${statusColors[order.status]}`}
                    >
                      {order.status}
                    </div>

                  </div>

                  {/* ACTIONS */}
                  <div className="mt-8 flex flex-col md:flex-row gap-4">

                    {/* STATUS */}
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(
                          order,
                          e.target.value
                        )
                      }
                      className="border border-zinc-200 rounded-2xl px-5 py-4 font-bold bg-white"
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

                    {/* DESIGN */}
                    {order.design ? (

                      <a
                        href={order.design}
                        target="_blank"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transition-all duration-300 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 w-fit"
                      >

                        <Eye size={18} />

                        View Design

                      </a>

                    ) : (

                      <label className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:scale-105 transition-all duration-300 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 cursor-pointer w-fit">

                        <Upload size={18} />

                        Upload Design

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
                                  "Design Uploaded 🚀"
                                );

                                fetchOrders();

                              } else {

                                alert(
                                  "Upload Failed"
                                );
                              }

                            } catch (error) {

                              console.log(error);

                            }
                          }}
                        />

                      </label>
                    )}

                  </div>

                </div>
              )
            )
          )}

        </div>

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-5">

          <div className="bg-white/95 backdrop-blur-2xl rounded-[40px] w-full max-w-3xl p-10 shadow-[0_20px_100px_rgba(0,0,0,0.25)] border border-white">

            <h2 className="text-5xl font-black mb-3">
              Create Order 🚀
            </h2>

            <p className="text-zinc-500 text-lg mb-8">
              Add a new customer order for Printeda
            </p>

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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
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
                className="border-2 border-zinc-200 bg-zinc-50 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition-all"
              />

            </div>

            {/* REMAINING */}
            <div className="mt-7 bg-red-50 border border-red-100 rounded-3xl p-5">

              <p className="text-zinc-500 font-semibold">
                Remaining Payment
              </p>

              <h2 className="text-5xl font-black text-red-500 mt-2">
                ₹ {formData.amount - formData.paid}
              </h2>

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8">

              <button
                onClick={createOrder}
                disabled={creating}
                className="flex-1 bg-gradient-to-r from-black to-zinc-700 hover:scale-105 transition-all duration-300 text-white py-5 rounded-2xl font-black shadow-xl"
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
                className="flex-1 bg-zinc-200 hover:bg-zinc-300 transition-all py-5 rounded-2xl font-black"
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