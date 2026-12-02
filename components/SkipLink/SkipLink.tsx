import styles from "./SkipLink.module.css";

/** Hidden link that appears on first Tab press so keyboard users can jump past the nav. */
export default function SkipLink() {
  return (
    <a href="#main" className={styles.link}>
      Skip to content
    </a>
  );
}
