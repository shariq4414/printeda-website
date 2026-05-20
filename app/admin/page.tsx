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
  CheckCircle2,
  Loader2,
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
      <div className="w-72 bg-black text-white hidden lg:flex flex-col">

        {/* LOGO */}
        <div className="px-8 py-8 border-b border-zinc-800">

          <h1 className="text-3xl font-bold">
            Printeda
          </h1>

          <p className="text-zinc-500 text-sm mt-1">
            Admin Dashboard
          </p>

        </div>

        {/* MENU */}
        <div className="p-5 space-y-2">

          <div className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-xl">

            <LayoutDashboard size={18} />

            Dashboard

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-xl transition-all cursor-pointer">

            <ShoppingBag size={18} />

            Orders

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-xl transition-all cursor-pointer">

            <Wallet size={18} />

            Payments

          </div>

          <div className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-xl transition-all cursor-pointer">

            <PackageCheck size={18} />

            Tracking

          </div>

        </div>

      </div>

      {/* MAIN */}
      <div className="flex-1">

        {/* TOPBAR */}
        <div className="bg-white border-b border-zinc-200 px-8 py-5 flex items-center justify-between">

          <div>

            <h1 className="text-3xl font-bold">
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
              className="h-11 px-5 rounded-xl bg-black text-white hover:bg-zinc-800 transition-all flex items-center gap-2 font-medium"
            >

              <Plus size={18} />

              Add Order

            </button>

            <UserButton />

          </div>

        </div>

        {/* CONTENT */}
        <div className="p-6">

          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

            <div className="bg-white border border-zinc-200 rounded-2xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Orders
                  </p>

                  <h2 className="text-4xl font-bold mt-2">
                    {orders.length}
                  </h2>

                </div>

                <div className="bg-blue-100 p-3 rounded-xl">

                  <ShoppingBag className="text-blue-600" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Revenue
                  </p>

                  <h2 className="text-4xl font-bold text-green-600 mt-2">
                    ₹ {totalRevenue}
                  </h2>

                </div>

                <div className="bg-green-100 p-3 rounded-xl">

                  <IndianRupee className="text-green-600" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Paid
                  </p>

                  <h2 className="text-4xl font-bold text-blue-600 mt-2">
                    ₹ {totalPaid}
                  </h2>

                </div>

                <div className="bg-blue-100 p-3 rounded-xl">

                  <Wallet className="text-blue-600" />

                </div>

              </div>

            </div>

            <div className="bg-white border border-zinc-200 rounded-2xl p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-zinc-500 text-sm">
                    Remaining
                  </p>

                  <h2 className="text-4xl font-bold text-red-500 mt-2">
                    ₹ {totalRemaining}
                  </h2>

                </div>

                <div className="bg-red-100 p-3 rounded-xl">

                  <Wallet className="text-red-500" />

                </div>

              </div>

            </div>

          </div>

          {/* SEARCH */}
          <div className="bg-white border border-zinc-200 rounded-2xl p-4 mb-6">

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
                className="h-12 px-4 rounded-xl border border-zinc-200 bg-white text-sm outline-none"
              >

                <option value="All">
                  All Status
                </option>

                <option value="Order Received">
                  Order Received
                </option>

                <option value="Designing">
                  Designing
                </option>

                <option value="Printing">
                  Printing
                </option>

                <option value="Packaging">
                  Packaging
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
            <div className="grid grid-cols-9 gap-4 px-5 py-4 bg-zinc-50 border-b border-zinc-200 text-sm font-semibold text-zinc-500">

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
                    className="grid grid-cols-9 gap-4 px-5 py-5 items-center border-b border-zinc-100 hover:bg-zinc-50 transition-all"
                  >

                    {/* ORDER */}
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

                      <p className="font-medium">

                        {order.product}

                      </p>

                    </div>

                    {/* AMOUNT */}
                    <div className="font-semibold">

                      ₹ {order.amount}

                    </div>

                    {/* PAID */}
                    <div className="text-green-600 font-semibold">

                      ₹ {order.paid}

                    </div>

                    {/* REMAINING */}
                    <div className="text-red-500 font-semibold">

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
                        className="h-10 px-3 rounded-xl border border-zinc-200 bg-white text-sm outline-none"
                      >

                        <option>
                          Order Received
                        </option>

                        <option>
                          Designing
                        </option>

                        <option>
                          Printing
                        </option>

                        <option>
                          Packaging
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

                        {/* VIEW */}
                        {order.design && (

                          <a
                            href={order.design}
                            target="_blank"
                            className="w-10 h-10 rounded-xl bg-blue-100 hover:bg-blue-200 flex items-center justify-center transition"
                          >

                            <Eye
                              size={18}
                              className="text-blue-600"
                            />

                          </a>
                        )}

                        {/* REPLACE */}
                        <button
                          onClick={() =>
                            uploadDesign(
                              order
                            )
                          }
                          className="w-10 h-10 rounded-xl bg-purple-100 hover:bg-purple-200 flex items-center justify-center transition"
                        >

                          {
                            order.design ? (

                              <Pencil
                                size={18}
                                className="text-purple-600"
                              />

                            ) : (

                              <Upload
                                size={18}
                                className="text-purple-600"
                              />

                            )
                          }

                        </button>

                        {/* DELETE DESIGN */}
                        {order.design && (

                          <button
                            onClick={() =>
                              deleteDesign(
                                order
                              )
                            }
                            className="w-10 h-10 rounded-xl bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
                          >

                            <Trash2
                              size={18}
                              className="text-red-600"
                            />

                          </button>
                        )}

                      </div>

                    </div>

                    {/* ACTIONS */}
                    <div>

                      <div className="flex items-center gap-2">

                        {/* EDIT PAYMENT */}
                        <button
                          onClick={() =>
                            editPayment(
                              order
                            )
                          }
                          className="w-10 h-10 rounded-xl bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center transition"
                        >

                          <Pencil
                            size={18}
                            className="text-zinc-700"
                          />

                        </button>

                        {/* WHATSAPP */}
                        <a
                          href={`https://wa.me/91${order.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
`Your Order has been recieved

Order ID: ${order.orderId}
Product: ${order.product}
Total Amount: ₹${order.amount}
Paid: ₹${order.paid}
Remaining: ₹${order.remaining}

Thank you for choosing Printeda powered by Anwar Computer`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-xl bg-green-100 hover:bg-green-200 flex items-center justify-center transition"
                        >

                          <MessageCircle
                            size={18}
                            className="text-green-600"
                          />

                        </a>

                        {/* DELETE ORDER */}
                        <button
                          onClick={() =>
                            deleteOrder(
                              order._id
                            )
                          }
                          className="w-10 h-10 rounded-xl bg-red-100 hover:bg-red-200 flex items-center justify-center transition"
                        >

                          <Trash2
                            size={18}
                            className="text-red-600"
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

            {/* REMAINING */}
            <div className="mt-5 bg-red-50 border border-red-100 rounded-2xl p-5">

              <p className="text-zinc-500 text-sm">
                Remaining Payment
              </p>

              <h3 className="text-3xl font-bold text-red-500 mt-2">

                ₹ {formData.amount - formData.paid}

              </h3>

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