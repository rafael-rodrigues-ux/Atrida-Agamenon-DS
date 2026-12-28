import React from "react";
import { cx } from "./cx.js";

/** Content surface, with optional icon, title, footer and featured outline. */
export function Card({ children, as: Root = "div", elevated = false, featured = false, icon, title, titleAs: Title = "h3", footer, padding, className, style, ...rest }) {
  return (
    <Root
      {...rest}
      className={cx("ag-card", elevated && "ag-card--elevated", featured && "ag-card--featured", icon && "ag-card--icon", className)}
      style={padding === undefined ? style : { padding, ...style }}
    >
      {icon && <span className="ag-icon-tile" aria-hidden="true">{icon}</span>}
      <div className="ag-card__body">
        {title && <Title className="ag-card__title">{title}</Title>}
        {children}
        {footer && <div className="ag-card__footer">{footer}</div>}
      </div>
    </Root>
  );
}
