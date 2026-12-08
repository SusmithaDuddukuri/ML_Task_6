import { useMemo, useState } from "react";

const initialItems = ["Review recorded assessment results","Check required input fields","Record professional review status","Identify records requiring attention"].map((label, index) => ({
  id: index + 1,
  label,
  completed: false,
}));

export default function CareAxisRiskAssessmentReviewWorkspace() {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [newItem, setNewItem] = useState("");
  const [filter, setFilter] = useState("all");
  const [notice, setNotice] = useState("");

  const completed = items.filter((item) => item.completed).length;
  const progress = items.length
    ? Math.round((completed / items.length) * 100)
    : 0;

  const visibleItems = useMemo(() => {
    return items.filter((item) => {
      const matchesQuery = item.label.toLowerCase().includes(query.trim().toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "open" && !item.completed) ||
        (filter === "done" && item.completed);

      return matchesQuery && matchesFilter;
    });
  }, [items, query, filter]);

  function toggleItem(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
    setNotice("Workspace item updated.");
  }

  function addItem(event) {
    event.preventDefault();

    if (!newItem.trim()) {
      setNotice("Enter an item description first.");
      return;
    }

    setItems((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        label: newItem.trim(),
        completed: false,
      },
    ]);

    setNewItem("");
    setNotice("New workspace item added.");
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <span style={styles.eyebrow}>CAREAXIS HEALTH · ML GOVERNANCE</span>
          <h1 style={styles.title}>Risk Assessment Review</h1>
          <p style={styles.description}>
            Organize review activities, monitor workflow progress, and
            record governance follow-ups.
          </p>
        </div>
        <span style={styles.tag}>Demonstration workspace</span>
      </header>

      <section style={styles.metrics} aria-label="Workspace summary">
        <article style={styles.metric}>
          <strong>{items.length}</strong>
          <span>Total items</span>
        </article>
        <article style={styles.metric}>
          <strong>{completed}</strong>
          <span>Completed</span>
        </article>
        <article style={styles.metric}>
          <strong>{items.length - completed}</strong>
          <span>Pending</span>
        </article>
        <article style={styles.metric}>
          <strong>{progress}%</strong>
          <span>Progress</span>
        </article>
      </section>

      <section style={styles.panel}>
        <div style={styles.progressTrack}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>

        <div style={styles.toolbar}>
          <input
            aria-label="Search workspace items"
            placeholder="Search review activities..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            style={styles.input}
          />
          <select
            aria-label="Filter workspace items"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            style={styles.select}
          >
            <option value="all">All items</option>
            <option value="open">Pending</option>
            <option value="done">Completed</option>
          </select>
        </div>

        <ul style={styles.list}>
          {visibleItems.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <label style={styles.itemLabel}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                <span
                  style={{
                    ...styles.itemText,
                    ...(item.completed ? styles.completed : {}),
                  }}
                >
                  {item.label}
                </span>
              </label>
              <span style={item.completed ? styles.done : styles.pending}>
                {item.completed ? "Completed" : "Pending"}
              </span>
            </li>
          ))}
          {visibleItems.length === 0 && (
            <li style={styles.empty}>No matching workspace items.</li>
          )}
        </ul>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.subheading}>Add a review activity</h2>
        <form onSubmit={addItem} style={styles.form}>
          <input
            aria-label="New review activity"
            placeholder="Describe a follow-up activity..."
            value={newItem}
            onChange={(event) => setNewItem(event.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Add activity
          </button>
        </form>
        {notice && (
          <p role="status" aria-live="polite" style={styles.notice}>
            {notice}
          </p>
        )}
      </section>

      <p style={styles.disclaimer}>
        Demonstration workflow only. This workspace does not generate
        clinical diagnoses or replace qualified professional review.
      </p>
    </main>
  );
}

const styles = {
  page: {
    display: "grid",
    gap: 19,
    padding: 24,
    color: "#203047",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
  },
  eyebrow: {
    color: "#247d91",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.2,
  },
  title: { fontSize: 27, margin: "8px 0" },
  description: { color: "#64748b", lineHeight: 1.6, margin: 0 },
  tag: {
    color: "#176b7c",
    background: "#e2f2f5",
    borderRadius: 18,
    padding: "8px 12px",
    fontSize: 12,
    fontWeight: 700,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))",
    gap: 12,
  },
  metric: {
    display: "grid",
    gap: 6,
    padding: 16,
    border: "1px solid #dce6ed",
    borderRadius: 11,
    background: "#fff",
  },
  panel: {
    background: "#fff",
    border: "1px solid #dce6ed",
    borderRadius: 12,
    padding: 19,
    minWidth: 0,
  },
  progressTrack: {
    height: 7,
    background: "#e9eff3",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 17,
  },
  progressBar: {
    height: "100%",
    background: "#247d91",
    transition: "width 180ms ease",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 12,
  },
  input: {
    flex: "1 1 220px",
    minWidth: 0,
    padding: "11px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    background: "#fff",
    color: "#203047",
  },
  select: {
    padding: "10px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    background: "#fff",
  },
  list: { listStyle: "none", margin: 0, padding: 0 },
  listItem: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    padding: "13px 3px",
    borderBottom: "1px solid #edf1f4",
  },
  itemLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: "1 1 200px",
  },
  itemText: { fontSize: 13 },
  completed: { color: "#94a3b8", textDecoration: "line-through" },
  done: { color: "#047857", fontSize: 11, fontWeight: 700 },
  pending: { color: "#b45309", fontSize: 11, fontWeight: 700 },
  empty: { textAlign: "center", padding: 22, color: "#64748b" },
  subheading: { fontSize: 16, margin: "0 0 13px" },
  form: { display: "flex", flexWrap: "wrap", gap: 10 },
  button: {
    border: 0,
    borderRadius: 8,
    padding: "11px 16px",
    background: "#176b7c",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  notice: { color: "#176b7c", fontSize: 12 },
  disclaimer: { color: "#64748b", fontSize: 11, lineHeight: 1.6 },
};
