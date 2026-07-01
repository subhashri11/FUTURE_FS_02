import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  LuArrowLeft, LuPencil, LuTrash2, LuMail, LuPhone, LuMapPin, LuUsersRound,
  LuDollarSign, LuTag, LuCalendarDays, LuSend, LuX,
} from 'react-icons/lu';
import leadService from '../services/leadService';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { formatDate, formatDateTime, formatCurrency } from '../utils/format';
import '../styles/LeadDetails.css';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const fetchLead = async () => {
    try {
      const data = await leadService.getLeadById(id);
      setLead(data);
    } catch (err) {
      toast.error('Could not load lead.');
      navigate('/leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLead();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setAddingNote(true);
    try {
      const updated = await leadService.addNote(id, { text: noteText.trim() });
      setLead(updated);
      setNoteText('');
      toast.success('Note added');
    } catch (err) {
      toast.error('Could not add note.');
    } finally {
      setAddingNote(false);
    }
  };

  const confirmDeleteNote = async () => {
    if (!noteToDelete) return;
    try {
      const updated = await leadService.deleteNote(id, noteToDelete);
      setLead(updated);
      toast.success('Note removed');
    } catch (err) {
      toast.error('Could not remove note.');
    } finally {
      setNoteToDelete(null);
    }
  };

  const handleDeleteLead = async () => {
    setDeleting(true);
    try {
      await leadService.deleteLead(id);
      toast.success('Lead deleted');
      navigate('/leads');
    } catch (err) {
      toast.error('Could not delete lead.');
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage label="Loading lead…" />;
  if (!lead) return null;

  const timeline = [
    { label: 'Lead Created', date: lead.createdAt },
    { label: 'Last Updated', date: lead.updatedAt },
  ];

  return (
    <div>
      <Link to="/leads" className="back-link">
        <LuArrowLeft size={15} /> Back to leads
      </Link>

      <div className="page-header">
        <div>
          <h1>{lead.clientName}</h1>
          <p>{lead.companyName || 'Individual client'} · Lead since {formatDate(lead.createdAt)}</p>
        </div>
        <div className="action-group">
          <button className="btn btn-outline" onClick={() => navigate(`/leads/${id}/edit`)}>
            <LuPencil size={15} /> Edit
          </button>
          <button className="btn btn-danger-outline" onClick={() => setDeleteModalOpen(true)}>
            <LuTrash2 size={15} /> Delete
          </button>
        </div>
      </div>

      <div className="lead-details-grid">
        <div className="lead-details-main">
          <div className="card detail-card">
            <div className="detail-card-header">
              <h3>Client Information</h3>
              <StatusBadge status={lead.status} />
            </div>
            <div className="detail-info-grid">
              <div className="detail-info-item">
                <LuMail size={16} />
                <div><span>Email</span><p>{lead.email}</p></div>
              </div>
              <div className="detail-info-item">
                <LuPhone size={16} />
                <div><span>Phone</span><p>{lead.phone}</p></div>
              </div>
              <div className="detail-info-item">
                <LuTag size={16} />
                <div><span>Event Type</span><p>{lead.eventType}</p></div>
              </div>
              <div className="detail-info-item">
                <LuCalendarDays size={16} />
                <div><span>Event Date</span><p>{formatDate(lead.eventDate)}</p></div>
              </div>
              <div className="detail-info-item">
                <LuMapPin size={16} />
                <div><span>Venue</span><p>{lead.venue || '—'}</p></div>
              </div>
              <div className="detail-info-item">
                <LuUsersRound size={16} />
                <div><span>Guest Count</span><p>{lead.guestCount || '—'}</p></div>
              </div>
              <div className="detail-info-item">
                <LuDollarSign size={16} />
                <div><span>Budget</span><p>{formatCurrency(lead.budget)}</p></div>
              </div>
              <div className="detail-info-item">
                <LuSend size={16} />
                <div><span>Lead Source</span><p>{lead.leadSource}</p></div>
              </div>
            </div>
          </div>

          <div className="card detail-card">
            <h3>Notes &amp; Follow-up History</h3>
            <form className="note-form" onSubmit={handleAddNote}>
              <textarea
                className="form-control"
                placeholder="Add a follow-up note…"
                rows={2}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
              />
              <button type="submit" className="btn btn-accent" disabled={addingNote || !noteText.trim()}>
                {addingNote ? 'Adding…' : 'Add Note'}
              </button>
            </form>

            {lead.notes.length === 0 ? (
              <div className="empty-state">
                <h3>No notes yet</h3>
                <p>Add the first follow-up note above.</p>
              </div>
            ) : (
              <ul className="notes-list">
                {lead.notes.map((note) => (
                  <li key={note._id} className="note-item">
                    <div className="note-item-header">
                      <span className="note-author">{note.author}</span>
                      <span className="note-date">{formatDateTime(note.createdAt)}</span>
                      <button className="note-delete" onClick={() => setNoteToDelete(note._id)} aria-label="Delete note">
                        <LuX size={14} />
                      </button>
                    </div>
                    <p>{note.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lead-details-side">
          <div className="card detail-card">
            <h3>Timeline</h3>
            <ul className="timeline-list">
              {timeline.map((item) => (
                <li key={item.label}>
                  <span className="timeline-dot" />
                  <div>
                    <p className="timeline-label">{item.label}</p>
                    <p className="timeline-date">{formatDateTime(item.date)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete this lead?"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
            <button className="btn btn-danger-outline" onClick={handleDeleteLead} disabled={deleting}>
              {deleting ? 'Deleting…' : 'Delete Lead'}
            </button>
          </>
        }
      >
        This will permanently remove <strong>{lead.clientName}</strong> and all of their notes. This action
        cannot be undone.
      </Modal>

      <Modal
        open={!!noteToDelete}
        onClose={() => setNoteToDelete(null)}
        title="Delete this note?"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setNoteToDelete(null)}>Cancel</button>
            <button className="btn btn-danger-outline" onClick={confirmDeleteNote}>Delete Note</button>
          </>
        }
      >
        This note will be permanently removed from the follow-up history.
      </Modal>
    </div>
  );
};

export default LeadDetails;
