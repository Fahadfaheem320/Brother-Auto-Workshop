import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

type ButtonProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "gold" | "outline" | "light";
  className?: string;
  icon?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  "aria-label"?: string;
};

const buttonClass = (variant: ButtonProps["variant"], className = "") =>
  `button button-${variant ?? "gold"} ${className}`;

export default function Button({
  children,
  to,
  href,
  variant = "gold",
  className,
  icon = true,
  ...props
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight size={17} aria-hidden="true" />}
    </>
  );
  const classes = buttonClass(variant, className);

  if (to) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="button-motion">
        <Link className={classes} to={to}>
          {content}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="button-motion">
        <a className={classes} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
          {content}
        </a>
      </motion.div>
    );
  }
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      type={props.type}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props["aria-label"]}
    >
      {content}
    </motion.button>
  );
}
