export default function Home() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Welcome to Next.js App</h1>
      <p style={styles.description}>
        This is a simple Next.js application.
      </p>
    </main>
  );
}

const styles = {
  main: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#0070f3',
    color: 'white',
    padding: '2rem',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  description: {
    fontSize: '1.5rem',
  },
};
