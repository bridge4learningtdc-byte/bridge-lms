"use client";

import React, { CSSProperties } from "react";
import { useRouter } from "next/navigation";

const DashboardPage = () => {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: kung gusto mong gawin totoong logout sa Firebase,
    // dito natin ilalagay yung signOut(auth)
    alert("Logged out");
    router.push("/");
  };

  // --- dummy data (placeholder lang muna) ---
  const stats = [
    { label: "Enrolled Students", value: 68 },
    { label: "Active Programs", value: 7 },
    { label: "Today’s Sessions", value: 21 },
    { label: "Unpaid Balances", value: "₱32,500" },
  ];

  const upcomingSessions = [
    { time: "9:00 AM", name: "OT – Miguel Santos", room: "OT Room 1" },
    { time: "10:30 AM", name: "WRAP Group – Little Explorers", room: "Room Blue" },
    { time: "1:00 PM", name: "MARÓ Reading – Sofia D.", room: "Reading Nook" },
    { time: "3:00 PM", name: "SPED Tutorial – Carlo R.", room: "Room Lavender" },
  ];

  const quickLinks = [
    { label: "Add New Student", hint: "Create student profile + assign program" },
    { label: "View All Sessions", hint: "Check OT, SPED, Tutorial, MARÓ" },
    { label: "Generate Progress Report", hint: "For PTC / parent updates" },
    { label: "Billing & Payments", hint: "Track balances & packages" },
  ];

  return (
    <div style={pageStyle}>
      {/* Top bar */}
      <header style={topBarStyle}>
        <div>
          <h1 style={titleStyle}>Bridge for Learning LMS</h1>
          <p style={subtitleStyle}>Admin Dashboard</p>
        </div>

        <button onClick={handleLogout} style={logoutButtonStyle}>
          Logout
        </button>
      </header>

      {/* Main content */}
      <main style={contentStyle}>
        {/* Left column */}
        <section style={leftColumnStyle}>
          {/* Stats cards */}
          <div style={statsGridStyle}>
            {stats.map((item) => (
              <div key={item.label} style={statCardStyle}>
                <p style={statLabelStyle}>{item.label}</p>
                <p style={statValueStyle}>{item.value}</p>
              </div>
            ))}
          </div>

          {/* Upcoming sessions */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2 style={cardTitleStyle}>Today’s Schedule</h2>
              <span style={chipStyle}>Overview</span>
            </div>
            <ul style={sessionListStyle}>
              {upcomingSessions.map((session) => (
                <li key={session.time + session.name} style={sessionItemStyle}>
                  <div>
                    <p style={sessionTimeStyle}>{session.time}</p>
                    <p style={sessionNameStyle}>{session.name}</p>
                    <p style={sessionRoomStyle}>{session.room}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right column */}
        <section style={rightColumnStyle}>
          {/* Quick actions */}
          <div style={cardStyle}>
            <div style={cardHeaderStyle}>
              <h2 style={cardTitleStyle}>Quick Actions</h2>
              <span style={chipSoftStyle}>Admin</span>
            </div>

            <ul style={quickListStyle}>
              {quickLinks.map((link) => (
                <li key={link.label} style={quickItemStyle}>
                  <div>
                    <p style={quickLabelStyle}>{link.label}</p>
                    <p style={quickHintStyle}>{link.hint}</p>
                  </div>
                  <button style={quickButtonStyle}>Open</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Notes */}
          <div style={noteCardStyle}>
            <h3 style={noteTitleStyle}>Reminders for Today</h3>
            <ul style={noteListStyle}>
              <li>Review session notes before end of day.</li>
              <li>Check remaining sessions for package renewal.</li>
              <li>Prepare progress summaries for upcoming PTC.</li>
            </ul>
            <p style={noteFooterStyle}>
              <strong>Small Steps, Big Progress.</strong> 💜
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

/* ---------- styles (Bridge colors) ---------- */

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  background: "#F5F3FF",
  padding: "32px",
  fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  color: "#111827",
};

const topBarStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "24px",
};

const titleStyle: CSSProperties = {
  fontSize: "28px",
  fontWeight: 700,
  color: "#4C1D95", // deep purple
  margin: 0,
};

const subtitleStyle: CSSProperties = {
  fontSize: "14px",
  color: "#6B7280",
  marginTop: "4px",
};

const logoutButtonStyle: CSSProperties = {
  padding: "10px 20px",
  background: "#EF4444",
  borderRadius: "999px",
  border: "none",
  color: "white",
  fontWeight: 600,
  fontSize: "14px",
  cursor: "pointer",
  boxShadow: "0 8px 16px rgba(239, 68, 68, 0.25)",
};

const contentStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "2fr 1.2fr",
  gap: "20px",
};

const leftColumnStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const rightColumnStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const statsGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: "16px",
};

const statCardStyle: CSSProperties = {
  background: "white",
  borderRadius: "18px",
  padding: "16px 14px",
  boxShadow: "0 12px 24px rgba(148, 163, 184, 0.25)",
  border: "1px solid rgba(148, 163, 184, 0.35)",
};

const statLabelStyle: CSSProperties = {
  fontSize: "12px",
  color: "#6B7280",
  marginBottom: "6px",
};

const statValueStyle: CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
  color: "#7C3AED",
};

const cardStyle: CSSProperties = {
  background: "white",
  borderRadius: "22px",
  padding: "18px 18px 20px",
  boxShadow: "0 18px 30px rgba(148, 163, 184, 0.28)",
  border: "1px solid rgba(209, 213, 219, 0.6)",
};

const cardHeaderStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "10px",
};

const cardTitleStyle: CSSProperties = {
  fontSize: "16px",
  fontWeight: 600,
  margin: 0,
};

const chipStyle: CSSProperties = {
  padding: "4px 10px",
  borderRadius: "999px",
  background: "#EEF2FF",
  color: "#4F46E5",
  fontSize: "11px",
  fontWeight: 600,
};

const chipSoftStyle: CSSProperties = {
  padding: "4px 10px",
  borderRadius: "999px",
  background: "#F5F3FF",
  color: "#A855F7",
  fontSize: "11px",
  fontWeight: 600,
};

const sessionListStyle: CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const sessionItemStyle: CSSProperties = {
  padding: "10px 12px",
  borderRadius: "14px",
  background: "#F9FAFB",
  border: "1px solid #E5E7EB",
};

const sessionTimeStyle: CSSProperties = {
  fontSize: "12px",
  color: "#6B7280",
  margin: 0,
};

const sessionNameStyle: CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  margin: "2px 0",
};

const sessionRoomStyle: CSSProperties = {
  fontSize: "12px",
  color: "#9CA3AF",
  margin: 0,
};

const quickListStyle: CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const quickItemStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 12px",
  borderRadius: "14px",
  background: "#F9FAFB",
};

const quickLabelStyle: CSSProperties = {
  fontSize: "14px",
  fontWeight: 600,
  margin: 0,
};

const quickHintStyle: CSSProperties = {
  fontSize: "12px",
  color: "#9CA3AF",
  marginTop: "2px",
};

const quickButtonStyle: CSSProperties = {
  padding: "6px 12px",
  borderRadius: "999px",
  border: "none",
  background: "#7C3AED",
  color: "white",
  fontSize: "12px",
  fontWeight: 600,
  cursor: "pointer",
};

const noteCardStyle: CSSProperties = {
  background: "#111827",
  color: "white",
  borderRadius: "22px",
  padding: "18px 18px 20px",
  boxShadow: "0 18px 30px rgba(15, 23, 42, 0.5)",
};

const noteTitleStyle: CSSProperties = {
  fontSize: "15px",
  fontWeight: 600,
  marginTop: 0,
  marginBottom: "8px",
};

const noteListStyle: CSSProperties = {
  margin: 0,
  paddingLeft: "18px",
  fontSize: "13px",
  lineHeight: 1.6,
};

const noteFooterStyle: CSSProperties = {
  marginTop: "10px",
  fontSize: "12px",
  color: "#E5E7EB",
};

export default DashboardPage;
