import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  LuSearch, LuPlus, LuEye, LuPencil, LuTrash2, LuChevronLeft, LuChevronRight, LuArrowUpDown,
} from 'react-icons/lu';
import leadService from '../services/leadService';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { EVENT_TYPES, LEAD_STATUSES } from '../utils/constants';
import { formatDate, formatCurrency } from '../utils/format';
import '../styles/Leads.css';

const Leads = () => {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [eventType, setEventType] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLeads, setTotalLeads] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const data = await leadService.getLeads({
        search, status, eventType, sortBy, sortOrder, page, limit: 10,
      });
      setLeads(data.leads);
      setTotalPages(data.totalPages);
      setTotalLeads(data.totalLeads);
    } catch (err) {
      toast.error('Could not load leads.');
    } finally {
      setLoading(false);
    }
  }, [search, status, eventType, sortBy, sortOrder, page]);

  useEffect(() => {
    const timeout = setTimeout(fetchLeads, search ? 350 : 0);
    return () => clearTimeout(timeout);
  }, [fetchLeads]);

  useEffect(() => {
    setPage(1);
  }, [search, status, eventType, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder((o) => (o === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await leadService.deleteLead(deleteTarget._id);
      toast.success('Lead deleted successfully');
      setDeleteTarget(null);
      fetchLeads();
    } catch (err) {
      toast.error('Could not delete lead.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Leads</h1>
          <p>{totalLeads} total lead{totalLeads !== 1 ? 's' : ''}</p>
        </div>
        <button className="btn btn-accent" onClick={() => navigate('/leads/new')}>
          <LuPlus size={16} /> Add Lead
        </button>
      </div>

      <div className="card leads-toolbar">
        <div className="leads-search">
          <LuSearch size={16} />
          <input
            type="text"
            placeholder="Search by name, email, company or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="form-control toolbar-select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select className="form-control toolbar-select" value={eventType} onChange={(e) => setEventType(e.target.value)}>
          <option value="">All Event Types</option>
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="card">
        {loading ? (
          <LoadingSpinner label="Loading leads…" />
        ) : leads.length === 0 ? (
          <div className="empty-state">
            <h3>No leads found</h3>
            <p>Try adjusting your search or filters, or add a new lead.</p>
          </div>
        ) : (
          <>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Event Type</th>
                    <th className="sortable" onClick={() => handleSort('eventDate')}>
                      Event Date <LuArrowUpDown size={12} />
                    </th>
                    <th className="sortable" onClick={() => handleSort('budget')}>
                      Budget <LuArrowUpDown size={12} />
                    </th>
                    <th>Status</th>
                    <th className="sortable" onClick={() => handleSort('createdAt')}>
                      Created <LuArrowUpDown size={12} />
                    </th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead._id}>
                      <td><Link to={`/leads/${lead._id}`} className="table-link">{lead.clientName}</Link></td>
                      <td>{lead.email}</td>
                      <td>{lead.phone}</td>
                      <td>{lead.eventType}</td>
                      <td>{formatDate(lead.eventDate)}</td>
                      <td>{formatCurrency(lead.budget)}</td>
                      <td><StatusBadge status={lead.status} /></td>
                      <td>{formatDate(lead.createdAt)}</td>
                      <td>
                        <div className="action-group">
                          <button className="icon-btn" title="View" onClick={() => navigate(`/leads/${lead._id}`)}>
                            <LuEye size={15} />
                          </button>
                          <button className="icon-btn" title="Edit" onClick={() => navigate(`/leads/${lead._id}/edit`)}>
                            <LuPencil size={15} />
                          </button>
                          <button className="icon-btn danger" title="Delete" onClick={() => setDeleteTarget(lead)}>
                            <LuTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button className="icon-btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                <LuChevronLeft size={15} />
              </button>
              <span>Page {page} of {totalPages}</span>
              <button className="icon-btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                <LuChevronRight size={15} />
              </button>
            </div>
          </>
        )}
      </div>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete this lead?"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
            <button className="btn btn-danger-outline" onClick={confirmDelete} disabled={deleting}>
              {deleting ? 'Deleting…' : 'Delete Lead'}
            </button>
          </>
        }
      >
        This will permanently remove <strong>{deleteTarget?.clientName}</strong> and all of their notes.
        This action cannot be undone.
      </Modal>
    </div>
  );
};

export default Leads;
