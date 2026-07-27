import Sidebar from "@/components/sidebar";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <Sidebar />

      <main
        style={{
          padding: "40px",
          flex: 1,
        }}
      >
        <h1>PROJECT ATHENA</h1>

        <h2>Ghost Protocol</h2>

        <p>
          Welcome to Project Athena.
        </p>

        <p>
          Your mission begins here...
        </p>
      </main>
    </div>
  );
}