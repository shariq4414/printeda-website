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
      status: "Order Received",
    });

  // =========================
  // STATUS COLORS
  // =========================
  const statusColors: any = {

    "Order Received":
      "bg-yellow-100 text-yellow-700",

    Processing:
      "bg-blue-100 text-blue-700",

    Ready:
      "bg-purple-100 text-purple-700",

    Completed:
      "bg-green-100 text-green-700",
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
      <div className="min-h-screen flex items-center justify-center text-5xl font-bold">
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
      <div className="sticky top-0 z-40 bg-black text-white border-b border-white/10">

        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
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
              className="bg-white text-black hover:bg-zinc-200 transition-all px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2"
            >

              <Plus size={18} />

              Add Order

            </button>

            <UserButton />

          </div>

        </div>

      </div>

      {/* MAIN */}
      <div className="max-w-6xl mx-auto p-5">

        {/* SEARCH */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-4 mb-5">

          <div className="flex flex-col md:flex-row gap-4">

            {/* SEARCH */}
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

            {/* FILTER */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="border border-zinc-200 rounded-xl px-4 py-3 text-sm font-medium bg-white"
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
        <div className="grid md:grid-cols-4 gap-4 mb-5">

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

                <PackageCheck
                  className="text-blue-600"
                />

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

                <Loader2
                  className="text-blue-600"
                />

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

                <Clock3
                  className="text-purple-600"
                />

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

                <CheckCircle2
                  className="text-green-600"
                />

              </div>

            </div>

          </div>

        </div>

        {/* TABLE HEADER */}
        <div className="grid grid-cols-7 gap-4 px-5 py-3 text-sm font-semibold text-zinc-500">

          <div>Order</div>
          <div>Customer</div>
          <div>Product</div>
          <div>Payment</div>
          <div>Status</div>
          <div>Design</div>
          <div>Progress</div>

        </div>

        {/* ORDERS */}
        <div className="space-y-3">

          {loading ? (

            <div className="bg-white rounded-2xl p-10 text-center border border-zinc-200">

              <h2 className="text-2xl font-bold">
                Loading Orders...
              </h2>

            </div>

          ) : filteredOrders.length === 0 ? (

            <div className="bg-white rounded-2xl p-10 text-center border border-zinc-200">

              <h2 className="text-2xl font-bold">
                No Orders Found
              </h2>

            </div>

          ) : (

            filteredOrders.map(
              (order) => (

                <div
                  key={order._id}
                  className="bg-white border border-zinc-200 rounded-2xl px-5 py-4 hover:border-zinc-300 transition-all"
                >

                  <div className="grid grid-cols-7 items-center gap-4">

                    {/* ORDER ID */}
                    <div>

                      <p className="text-xs text-zinc-500">
                        Order ID
                      </p>

                      <h2 className="font-bold text-lg">
                        {order.orderId}
                      </h2>

                    </div>

                    {/* CUSTOMER */}
                    <div>

                      <p className="font-semibold">
                        {order.customerName}
                      </p>

                      <p className="text-sm text-zinc-500">
                        {order.phone}
                      </p>

                    </div>

                    {/* PRODUCT */}
                    <div>

                      <p className="font-semibold">
                        {order.product}
                      </p>

                    </div>

                    {/* PAYMENT */}
                    <div>

                      <p className="text-green-600 font-bold">
                        ₹ {order.paid}
                      </p>

                      <p className="text-xs text-red-500">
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
                        className="border border-zinc-200 rounded-xl px-3 py-2 text-sm font-medium bg-white outline-none"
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

                      {order.design ? (

                        <a
                          href={order.design}
                          target="_blank"
                          className="bg-blue-600 hover:bg-blue-700 transition-all text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 w-fit"
                        >

                          <Eye size={16} />

                          View

                        </a>

                      ) : (

                        <label className="bg-purple-600 hover:bg-purple-700 transition-all text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 cursor-pointer w-fit">

                          <Upload size={16} />

                          Upload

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

                    {/* BADGE */}
                    <div>

                      <div
                        className={`px-3 py-1 rounded-full text-xs font-semibold w-fit ${statusColors[order.status]}`}
                      >

                        {order.status}

                      </div>

                    </div>

                  </div>

                </div>
              )
            )
          )}

        </div>

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5">

          <div className="bg-white rounded-3xl w-full max-w-2xl p-8 border border-zinc-200">

            <h2 className="text-3xl font-bold mb-2">
              Create Order
            </h2>

            <p className="text-zinc-500 mb-6">
              Add a new order for Printeda
            </p>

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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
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
                className="border border-zinc-200 bg-zinc-50 rounded-xl px-4 py-3 outline-none"
              />

            </div>

            {/* REMAINING */}
            <div className="mt-5 bg-red-50 border border-red-100 rounded-2xl p-4">

              <p className="text-sm text-zinc-500">
                Remaining Payment
              </p>

              <h2 className="text-3xl font-bold text-red-500 mt-1">
                ₹ {formData.amount - formData.paid}
              </h2>

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-6">

              <button
                onClick={createOrder}
                disabled={creating}
                className="flex-1 bg-black hover:bg-zinc-800 transition-all text-white py-3 rounded-xl font-semibold"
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
                className="flex-1 bg-zinc-200 hover:bg-zinc-300 transition-all py-3 rounded-xl font-semibold"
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