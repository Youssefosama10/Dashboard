import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui", padding: 40, textAlign: "center" }}>
        <h1>404</h1>
        <p>Page not found</p>
        <p>
          <Link href="/en/dashboard">Back to Dashboard</Link>
        </p>
      </body>
    </html>
  );
}
