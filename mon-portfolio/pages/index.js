import Link from 'next/link';

export default function Home() {
  return (
    <div style={styles.container}>
      <h1>Bienvenue sur mon Portfolio</h1>
      <p>Je suis Oussema Bondka, étudiant chez GOMYCODE.</p>

      <nav style={styles.nav}>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <Link href="/about">À propos</Link>
          </li>
          <li style={styles.li}>
            <Link href="/projects">Projets</Link>
          </li>
          <li style={styles.li}>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

// ✅ Petit style rapide en JS pour que ce soit propre
const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    padding: '2rem',
    textAlign: 'center',
  },
  nav: {
    marginTop: '2rem',
  },
  ul: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
  },
  li: {
    fontSize: '1.2rem',
  },
};
