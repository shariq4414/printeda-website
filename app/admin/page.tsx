"use client";

import { useEffect, useState } from "react";

import {
  RedirectToSignIn,
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  LayoutDashboard,
  ShoppingBag,
  IndianRupee,
  Wallet,
  Search,
  Trash2,
  Pencil,
  MessageCircle,
  Upload,
  Eye,
  PackageCheck,
  Plus,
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
}

export default function AdminPage() {

  // =========================
  // CLERK
  // =========================
  const {
    isLoaded,
    isSignedIn,
    user,
  } = useUser();

  // =========================
  // STATES
  // =========================
  const [orders, setOrders] =
    useState<OrderType[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [creating, setCreating] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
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
  // ADMIN EMAIL
  // =========================
  const adminEmail =
    "hello.printeda@gmail.com";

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

      setOrders(
        data.orders || []
      );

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

    if (creating) return;

    try {

      setCreating(true);

      const orderId =
        `PRT-${Math.floor(
          100000 +
          Math.random() * 900000
        )}`;

      const remaining =
        formData.amount -
        formData.paid;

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
              ...formData,
              orderId,
              remaining,
              design: "",
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {

        alert(
          "Failed to create order"
        );

        return;
      }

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
        "Something went wrong"
      );

    } finally {

      setCreating(false);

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

      if (!data.success) {

        alert(
          "Delete Failed"
        );

        return;
      }

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert(
        "Something went wrong"
      );
    }
  };

  // =========================
  // EDIT PAYMENT
  // =========================
  const editPayment = async (
    order: OrderType
  ) => {

    const paymentInput =
      prompt(
        "Enter New Payment"
      );

    if (
      paymentInput === null
    ) return;

    const newPayment =
      Number(paymentInput);

    if (
      isNaN(newPayment)
    ) {

      alert(
        "Invalid Amount"
      );

      return;
    }

    try {

      const updatedPaid =
        order.paid +
        newPayment;

      const updatedRemaining =
        order.amount -
        updatedPaid;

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
              paid:
                updatedPaid,

              remaining:
                updatedRemaining <
                0
                  ? 0
                  : updatedRemaining,

              status:
                updatedRemaining <=
                0
                  ? "Completed"
                  : order.status,
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {

        alert(
          "Update Failed"
        );

        return;
      }

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert(
        "Something went wrong"
      );
    }
  };

  // =========================
  // UPDATE STATUS
  // =========================
  const updateStatus = async (
    id: string,
    status: string
  ) => {

    try {

      await fetch(
        `/api/orders/${id}`,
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

      fetchOrders();

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // UPLOAD DESIGN
  // =========================
  const uploadDesign = async (
    order: OrderType
  ) => {

    const fileInput =
      document.createElement(
        "input"
      );

    fileInput.type = "file";

    fileInput.accept =
      "image/*";

    fileInput.click();

    fileInput.onchange =
      async () => {

        const file =
          fileInput.files?.[0];

        if (!file) return;

        try {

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

          if (!data.success) {

            alert(
              data.message
            );

            return;
          }

          fetchOrders();

        } catch (error) {

          console.log(error);

          alert(
            "Upload Failed"
          );
        }
      };
  };

  // =========================
  // DELETE DESIGN
  // =========================
  const deleteDesign = async (
    order: OrderType
  ) => {

    const confirmDelete =
      confirm(
        "Delete Design?"
      );

    if (!confirmDelete) return;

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

        fetchOrders();

      }

    } catch (error) {

      console.log(error);
    }
  };

  // =========================
  // SEARCH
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
  // TOTALS
  // =========================
  const totalRevenue =
    orders.reduce(
      (acc, item) =>
        acc + item.amount,
      0
    );

  const totalPaid =
    orders.reduce(
      (acc, item) =>
        acc + item.paid,
      0
    );

  const totalRemaining =
    orders.reduce(
      (acc, item) =>
        acc +
        item.remaining,
      0
    );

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
  // ADMIN CHECK
  // =========================
  if (
    user?.primaryEmailAddress
      ?.emailAddress !==
    adminEmail
  ) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-5xl font-bold">
        Access Denied ❌
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-zinc-100 flex">

      {/* SIDEBAR */}
      <div className="w-60 bg-black text-white hidden lg:flex flex-col">

        {/* LOGO */}
        <div className="px-6 py-6 border-b border-zinc-800">

          <h1 className="text-2xl font-bold">
            Printeda
          </h1>

          <p className="text-zinc-500 text-sm mt-1">
            Admin Dashboard
          </p>

        </div>

        {/* MENU */}
        <div className="p-4 space-y-2">

          <div className="flex items-center gap-3 bg-white/10 px-4 py-2.5 rounded-xl text-[15px]">

            <LayoutDashboard size={17} />

            Dashboard

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-2.5 rounded-xl text-[15px] transition-all cursor-pointer">

            <ShoppingBag size={17} />

            Orders

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-2.5 rounded-xl text-[15px] transition-all cursor-pointer">

            <Wallet size={17} />

            Payments

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-2.5 rounded-xl text-[15px] transition-all cursor-pointer">

            <PackageCheck size={17} />

            Tracking

          </div>

        </div>

      </div>

      {/* MAIN */}
      <div className="flex-1">

        {/* TOPBAR */}
        <div className="bg-white border-b border-zinc-200 px-6 py-4 flex items-center justify-between">

          <div>

            <h1 className="text-2xl font-bold">
              Dashboard
            </h1>

            <p className="text-zinc-500 text-sm mt-1">

              Welcome back,
              {" "}
              {user?.firstName ||
                "Admin"}

            </p>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                setShowModal(true)
              }
              className="h-10 px-4 rounded-xl bg-black text-white hover:bg-zinc-800 transition-all flex items-center gap-2 text-sm font-medium"
            >

              <Plus size={17} />

              Add Order

            </button>

            <UserButton />

          </div>

        </div>

        {/* CONTENT */}
        <div className="p-5 max-w-[1500px] mx-auto">

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">

            <div className="bg-white border border-zinc-200 rounded-2xl p-4">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Orders
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {orders.length}
                  </h2>

                </div>

                <div className="bg-zinc-100 p-3 rounded-xl">

                  <ShoppingBag className="text-zinc-700" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-4">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Revenue
                  </p>

                  <h2 className="text-3xl font-bold text-green-600 mt-2">
                    ₹ {totalRevenue}
                  </h2>

                </div>

                <div className="bg-zinc-100 p-3 rounded-xl">

                  <IndianRupee className="text-zinc-700" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-4">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Paid
                  </p>

                  <h2 className="text-3xl font-bold text-blue-600 mt-2">
                    ₹ {totalPaid}
                  </h2>

                </div>

                <div className="bg-zinc-100 p-3 rounded-xl">

                  <Wallet className="text-zinc-700" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-4">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Remaining
                  </p>

                  <h2 className="text-3xl font-bold text-red-500 mt-2">
                    ₹ {totalRemaining}
                  </h2>

                </div>

                <div className="bg-zinc-100 p-3 rounded-xl">

                  <Wallet className="text-zinc-700" />

                </div>

              </div>

            </div>

          </div>

          {/* SEARCH */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-4 mb-5">

            <div className="flex flex-col md:flex-row gap-4">

              <div className="flex items-center gap-3 flex-1 bg-zinc-100 rounded-xl px-4">

                <Search
                  size={17}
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
                className="h-11 px-4 rounded-xl border border-zinc-200 bg-white text-sm outline-none"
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

          {/* TABLE */}
          <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">

            {/* HEADER */}
            <div className="grid grid-cols-9 gap-4 px-5 py-4 bg-zinc-100/60 border-b border-zinc-200 text-sm font-semibold text-zinc-500">

              <div>Order</div>

              <div>Customer</div>

              <div>Product</div>

              <div>Amount</div>

              <div>Paid</div>

              <div>Remaining</div>

              <div>Status</div>

              <div>Design</div>

              <div>Actions</div>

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
                    className="grid grid-cols-9 gap-4 px-5 py-3 items-center border-b border-zinc-100 hover:bg-zinc-50 transition-all"
                  >

                    {/* ORDER */}
                    <div>

                      <p className="text-xs text-zinc-500">

                        Order ID

                      </p>

                      <h2 className="font-bold text-base">

                        {order.orderId}

                      </h2>

                    </div>

                    {/* CUSTOMER */}
                    <div>

                      <p className="font-semibold text-sm">

                        {order.customerName}

                      </p>

                      <p className="text-xs text-zinc-500">

                        {order.phone}

                      </p>

                    </div>

                    {/* PRODUCT */}
                    <div>

                      <p className="font-medium text-sm">

                        {order.product}

                      </p>

                    </div>

                    {/* AMOUNT */}
                    <div className="font-semibold text-sm">

                      ₹ {order.amount}

                    </div>

                    {/* PAID */}
                    <div className="text-green-600 font-semibold text-sm">

                      ₹ {order.paid}

                    </div>

                    {/* REMAINING */}
                    <div className="text-red-500 font-semibold text-sm">

                      ₹ {order.remaining}

                    </div>

                    {/* STATUS */}
                    <div>

                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateStatus(
                            order._id,
                            e.target.value
                          )
                        }
                        className="h-9 px-3 rounded-xl border border-zinc-200 bg-white text-sm outline-none"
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

                      <div className="flex items-center gap-2">

                        {order.design && (

                          <a
                            href={order.design}
                            target="_blank"
                            className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition"
                          >

                            <Eye
                              size={17}
                              className="text-zinc-700"
                            />

                          </a>
                        )}

                        <button
                          onClick={() =>
                            uploadDesign(
                              order
                            )
                          }
                          className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition"
                        >

                          {
                            order.design ? (

                              <Pencil
                                size={17}
                                className="text-zinc-700"
                              />

                            ) : (

                              <Upload
                                size={17}
                                className="text-zinc-700"
                              />

                            )
                          }

                        </button>

                        {order.design && (

                          <button
                            onClick={() =>
                              deleteDesign(
                                order
                              )
                            }
                            className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-red-100 flex items-center justify-center transition"
                          >

                            <Trash2
                              size={17}
                              className="text-red-500"
                            />

                          </button>
                        )}

                      </div>

                    </div>

                    {/* ACTIONS */}
                    <div>

                      <div className="flex items-center gap-2">

                        <button
                          onClick={() =>
                            editPayment(
                              order
                            )
                          }
                          className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition"
                        >

                          <Pencil
                            size={17}
                            className="text-zinc-700"
                          />

                        </button>

                        <a
                          href={`https://wa.me/91${order.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
`Your Order has been received

Order ID: ${order.orderId}
Product: ${order.product}
Total Amount: ₹${order.amount}
Paid: ₹${order.paid}
Remaining: ₹${order.remaining}

Thank you for choosing Printeda`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-green-100 flex items-center justify-center transition"
                        >

                          <MessageCircle
                            size={17}
                            className="text-green-600"
                          />

                        </a>

                        <button
                          onClick={() =>
                            deleteOrder(
                              order._id
                            )
                          }
                          className="w-9 h-9 rounded-xl bg-zinc-100 hover:bg-red-100 flex items-center justify-center transition"
                        >

                          <Trash2
                            size={17}
                            className="text-red-500"
                          />

                        </button>

                      </div>

                    </div>

                  </div>
                )
              )
            )}

          </div>

        </div>

      </div>

    </div>
  );
}