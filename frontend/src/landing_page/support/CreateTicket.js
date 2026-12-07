import React, { useState, useEffect } from "react";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3001";

function CreateTicket({
  searchQuery,
  tickets,
  showTracker,
  onCloseTracker,
  onCreateTicket,
}) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    fetch(`${API_BASE_URL}/support/categories`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
        }
      })
      .catch(() => {
        // leave empty if backend is offline
      })
      .finally(() => setLoading(false));
  }, []);

  const q = searchQuery.trim().toLowerCase();

  const filteredCategories = categories
    .map((cat) => {
      const matchingTopics = q
        ? (cat.topics || []).filter(
            (t) =>
              t.toLowerCase().includes(q) ||
              cat.title.toLowerCase().includes(q)
          )
        : cat.topics || [];
      return { ...cat, topics: matchingTopics };
    })
    .filter((cat) => cat.topics.length > 0);

  const handleOpenTopic = (category, topic) => {
    setSelectedTopic({ category, topic });
    setSubject(`${category}: ${topic}`);
    setDetails("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) return;
    onCreateTicket({
      category: selectedTopic.category,
      topic: selectedTopic.topic,
      subject: subject.trim(),
      details: details.trim(),
    });
    setSelectedTopic(null);
  };

  return (
    <div className="container py-5">
      {showTracker && (
        <div className="card border p-4 mb-5 rounded-3 bg-light">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fs-5 fw-semibold mb-0">
              My Support Tickets ({tickets.length})
            </h4>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={onCloseTracker}
            >
              Close
            </button>
          </div>
          {tickets.length === 0 ? (
            <p className="text-muted mb-0 small">
              No tickets raised yet. Select any topic below to create a ticket.
            </p>
          ) : (
            <div className="d-flex flex-column gap-2">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="bg-white border rounded p-3 d-flex justify-content-between align-items-start gap-3"
                >
                  <div>
                    <div className="fw-semibold text-dark small">
                      {t.id} — {t.subject}
                    </div>
                    <div className="text-muted small mt-1">{t.details}</div>
                  </div>
                  <div className="text-end">
                    <span className="badge bg-success">{t.status}</span>
                    <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                      {t.createdAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="text-center mb-5">
        <h2 className="fs-3 fw-semibold text-dark">
          To create a ticket, select a relevant topic
        </h2>
        <p className="text-muted">
          {q
            ? `Showing topics matching "${searchQuery}"`
            : "Browse by category to raise a support request"}
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5 text-muted">
          Loading support topics...
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="text-center py-5 text-muted">
          No help topics matched your search. Try another keyword.
        </div>
      ) : (
        <div className="row g-4">
          {filteredCategories.map((cat) => (
            <div key={cat._id || cat.title} className="col-lg-4 col-md-6 col-12">
              <div className="support-card h-100">
                <h4 className="fs-5 fw-bold text-dark mb-4 d-flex align-items-center">
                  <i className={`${cat.icon} text-primary me-2`}></i>
                  {cat.title}
                </h4>
                <div className="d-flex flex-column align-items-start">
                  {cat.topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => handleOpenTopic(cat.title, topic)}
                      className="support-link btn btn-link p-0 text-start border-0"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedTopic && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{ backgroundColor: "rgba(0,0,0,0.45)", zIndex: 1050 }}
          onClick={() => setSelectedTopic(null)}
        >
          <div
            className="bg-white rounded-3 p-4 shadow-lg"
            style={{ maxWidth: "480px", width: "100%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Create Support Ticket</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setSelectedTopic(null)}
              ></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  Describe your issue
                </label>
                <textarea
                  rows="4"
                  className="form-control"
                  placeholder="Provide details so our support team can assist you..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  required
                ></textarea>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setSelectedTopic(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateTicket;
