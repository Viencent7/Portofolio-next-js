import styles from './header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>Christoforus</h1>
      
      <nav className={styles.nav}>
        <a href="#">About</a>
        <a href="#">Skills</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
}