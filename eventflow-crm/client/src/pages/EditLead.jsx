import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LuArrowLeft } from 'react-icons/lu';
import leadService from '../services/leadService';
import LeadForm from '../components/LeadForm';
import LoadingSpinner from '../components/LoadingSpinner';

const EditLead = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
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
    fetchLead();
  }, [id, navigate]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      const { notes, ...leadFields } = payload;
      await leadService.updateLead(id, leadFields);
      toast.success('Lead updated successfully');
      navigate(`/leads/${id}`);
    } catch (error) {
      const message = error.response?.data?.message || 'Could not update lead.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage label="Loading lead…" />;
  if (!lead) return null;

  return (
    <div>
      <Link to={`/leads/${id}`} className="back-link">
        <LuArrowLeft size={15} /> Back to lead
      </Link>
      <div className="page-header">
        <div>
          <h1>Edit Lead</h1>
          <p>Update details for {lead.clientName}.</p>
        </div>
      </div>
      <LeadForm initialValues={lead} onSubmit={handleSubmit} submitting={submitting} submitLabel="Update Lead" />
    </div>
  );
};

export default EditLead;
