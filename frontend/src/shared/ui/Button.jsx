import styles from "./Button.module.css";

export function Button({ variant = "primary", className, ...props }) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");
  return <button className={classes} {...props} />;
}
