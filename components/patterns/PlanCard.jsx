import React from "react";
import { cx } from "../core/cx.js";
import { Button } from "../core/Button.jsx";
import { CheckList } from "./CheckList.jsx";

/** Pricing plan: name, grouped deliverables, price and action. */
export function PlanCard({ name, subtitle, description, base, groups = [], price, action, featured = false, className, ...rest }) {
  return (
    <article {...rest} className={cx("ag-card", "ag-plan", featured && "ag-card--featured", className)}>
      <h3 className="ag-plan__name">{name}</h3>
      {subtitle && <p className="ag-plan__subtitle">{subtitle}</p>}
      {description && <p className="ag-plan__description">{description}</p>}
      {base && <p className="ag-plan__base">{base}</p>}
      {groups.map((group, i) => (
        <div className="ag-plan__group" key={i}>
          {group.title && <h4 className="ag-plan__group-title">{group.title}</h4>}
          <CheckList items={group.items} />
        </div>
      ))}
      <div className="ag-plan__foot">
        <p className="ag-plan__price">{price}</p>
        {action && <Button block size="lg" variant={featured ? "primary" : "secondary"} href={action.href}>{action.label}</Button>}
      </div>
    </article>
  );
}
