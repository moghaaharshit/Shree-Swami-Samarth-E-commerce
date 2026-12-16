"use client";

import Image from "next/image";
import { getProduct } from "@/data/site";
import { formatINR } from "@/lib/utils";
import { normalizeOrderStatus, type Order, type OrderStatus } from "@/lib/orders";

type Props = {
  order: Order;
  admin?: boolean;
  onStatusChange?: (order: Order, status: OrderStatus) => void;
  onDelete?: (order: Order) => void;
  updating?: boolean;
  deleting?: boolean;
};

const statusLabel: Record<string, string> = {
  pending: "प्रलंबित",
  shipped: "शिप केले",
  completed: "पूर्ण",
  rejected: "नाकारले",
  placed: "प्रलंबित",
  confirmed: "कन्फर्म",
  delivered: "पूर्ण",
  cancelled: "नाकारले",
};

const ADMIN_STATUSES: OrderStatus[] = ["pending", "shipped", "completed", "rejected"];

export default function OrderCard({
  order,
  admin = false,
  onStatusChange,
  onDelete,
  updating = false,
  deleting = false,
}: Props) {
  return (
    <article className="order-card">
      <header className="order-card-head">
        <div className="order-card-id">
          <span className="order-card-id-label">ऑर्डर</span>
          <strong>#{order.id}</strong>
        </div>
        <span className={`order-card-status status-${order.status}`}>
          {statusLabel[order.status] ?? order.status}
        </span>
        <span className="order-card-date">
          {order.createdAtMs
            ? new Date(order.createdAtMs).toLocaleString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
        </span>
      </header>

      <div className="order-card-body">
        <div className="order-card-customer">
          <h3 className="order-card-name">{order.customer.fullName}</h3>
          <p className="order-card-line">
            <span className="order-card-icon">📞</span>
            <a href={`tel:+91${order.customer.phone}`}>{order.customer.phone}</a>
          </p>
          <p className="order-card-line">
            <span className="order-card-icon">📍</span>
            <span>{order.customer.address}</span>
          </p>
          {admin && order.userEmail && (
            <p className="order-card-line">
              <span className="order-card-icon">✉️</span>
              <span>{order.userEmail}</span>
            </p>
          )}
          <p className="order-card-line">
            <span className="order-card-icon">💳</span>
            <span>
              {order.paymentMethod === "cod"
                ? "कॅश ऑन डिलिव्हरी (COD)"
                : "ऑनलाइन पेमेंट"}
            </span>
          </p>
          {order.locationLink && (
            <a
              className="order-card-map"
              href={order.locationLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              🗺️ Google Maps वर लोकेशन पहा
            </a>
          )}
        </div>

        <div className="order-card-items">
          <h4 className="order-card-items-title">उत्पादने</h4>
          <ul className="order-card-items-list">
            {order.items.map((it, i) => {
              const product = getProduct(it.slug);
              return (
                <li key={i} className="order-card-item">
                  <div className="order-card-item-img">
                    {product ? (
                      <Image
                        src={product.image}
                        alt={product.imageAlt.mr}
                        fill
                        sizes="64px"
                        className="order-card-item-img-el"
                      />
                    ) : (
                      <span className="order-card-item-fallback">📦</span>
                    )}
                  </div>
                  <div className="order-card-item-info">
                    <p className="order-card-item-name">{it.name}</p>
                    <p className="order-card-item-meta">
                      {it.variantLabel} × {it.qty}
                    </p>
                  </div>
                  <div className="order-card-item-price">
                    ₹{formatINR(it.lineTotal)}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="order-card-foot">
        <span className="order-card-total-label">एकूण रक्कम</span>
        <strong className="order-card-total">₹{formatINR(order.total)}</strong>
      </footer>

      {admin && order.id && (
        <div className="order-status-actions">
          <span className="order-status-actions-label">Status:</span>
          {ADMIN_STATUSES.map((status) => {
            const isCurrent =
              order.status === status ||
              (status === "pending" && order.status === "placed") ||
              (status === "completed" && order.status === "delivered") ||
              (status === "rejected" && order.status === "cancelled");
            return (
              <button
                key={status}
                type="button"
                className={`order-status-btn status-${status}${isCurrent ? " is-active" : ""}`}
                disabled={updating || isCurrent}
                onClick={() => onStatusChange?.(order, status)}
              >
                {statusLabel[status]}
              </button>
            );
          })}
          {normalizeOrderStatus(order.status) === "completed" && onDelete && (
            <button
              type="button"
              className="btn btn-outline order-delete-btn"
              disabled={updating || deleting}
              onClick={() => onDelete(order)}
            >
              {deleting ? "Deleting..." : "🗑️ Delete"}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
