"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PackageOrderActions({ title, image, plan }) {
  const pathname = usePathname();
  const marketplace = pathname?.startsWith("/tech-marketplace") ? "tech" : pathname?.startsWith("/research-marketplace") ? "research" : "";
  const query = new URLSearchParams({
    title,
    image,
    package: plan.name,
    price: plan.price,
    delivery: plan.delivery || plan.days || "To be confirmed",
  });
  if (marketplace) query.set("marketplace", marketplace);
  const orderHref = `/order?${query.toString()}`;

  return (
    <>
      <Link className="research-package-order" href={orderHref}>Continue to order ({plan.price})</Link>
      <Link className="research-package-contact" href={orderHref}>Contact to order</Link>
    </>
  );
}
