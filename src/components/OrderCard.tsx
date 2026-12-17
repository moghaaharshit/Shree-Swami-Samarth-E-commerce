"use client";

import Image from "next/image";
import { getProduct } from "@/data/site";
import { formatINR } from "@/lib/utils";
import { normalizeOrderStatus, type Order, type OrderStatus } from "@/lib/orders";
import { useOptionalStore } from "@/components/StoreProvider";
import { getDictionary } from "@/i18n/dictionaries";
import {
  customVariantLabel,
  productName,
  variantLabel,
} from "@/i18n/format";

type Props = {
  order: Order;
  admin?: boolean;
  onStatusChange?: (order: Order, status: OrderStatus) => void;
  onDelete?: (order: Order) => void;
  updating?: boolean;
  deleting?: boolean;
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
  const store = useOptionalStore();
  const t = store?.t ?? getDictionary("mr");
  const lang = store?.lang ?? "mr";
  const normalized = normalizeOrderStatus(order.status);

  const statusLabel: Record<OrderStatus, string> = {
    pending: t.orders.statusPending,
    shipped: t.orders.statusShipped,
    completed: t.orders.statusCompleted,
    rejected: t.orders.statusRejected,
  };

  return (
    <article className="order-card">
      <header className="order-card-head">
        <div className="order-card-id">
          <span className="order-card-id-label">{t.orders.orderLabel}</span>
          <strong>#{order.id}</strong>
        </div>
        <span className={`order-card-status status-${order.status}`}>
          {statusLabel[normalized] ?? order.status}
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
              {order.paymentMethod === "cod" ? t.orders.cod : t.orders.online}
            </span>
          </p>
          {order.locationLink && (
            <a
              className="order-card-map"
              href={order.locationLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.orders.openMap}
            </a>
          )}
        </div>

        <div className="order-card-items">
          <h4 className="order-card-items-title">{t.orders.itemsTitle}</h4>
          <ul className="order-card-items-list">
            {order.items.map((it, i) => {
              const product =
                store?.products.find((p) => p.slug === it.slug) ??
                getProduct(it.slug);
              const variant = product?.variants.find((v) => v.id === it.variantId);
              const itemName = product ? productName(product, lang) : it.name;
              const itemLabel = variant
                ? customVariantLabel(variant, lang) ?? variantLabel(variant, lang, t)
                : it.variantLabel;
              return (
                <li key={i} className="order-card-item">
                  <div className="order-card-item-img">
                    {product ? (
                      <Image
                        src={product.image}
                        alt={product.imageAlt[lang] ?? product.imageAlt.mr}
                        fill
                        sizes="64px"
                        className="order-card-item-img-el"
                      />
                    ) : (
                      <span className="order-card-item-fallback">📦</span>
                    )}
                  </div>
                  <div className="order-card-item-info">
                    <p className="order-card-item-name">{itemName}</p>
                    <p className="order-card-item-meta">
                      {itemLabel} × {it.qty}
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
        <span className="order-card-total-label">{t.orders.totalLabel}</span>
        <strong className="order-card-total">₹{formatINR(order.total)}</strong>
      </footer>

      {admin && order.id && (
        <div className="order-status-actions">
          <span className="order-status-actions-label">Status:</span>
          {ADMIN_STATUSES.map((status) => {
            const isCurrent = normalized === status;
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
          {normalized === "completed" && onDelete && (
            <button
              type="button"
              className="btn btn-outline order-delete-btn"
              disabled={updating || deleting}
              onClick={() => onDelete(order)}
            >
              {deleting ? t.orders.deleting : t.orders.deleteBtn}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
