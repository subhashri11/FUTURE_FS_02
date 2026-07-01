import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import LeadForm from '../components/LeadForm';
import leadService from '../services/leadService';

const AddLead = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      const { notes, ...leadFields } = payload;
      const created = await leadService.createLead(leadFields);

      if (notes && notes.trim()) {
        await leadService.addNote(created._id, { text: notes.trim() });
      }

      toast.success('Lead created successfully');
      navigate(`/leads/${created._id}`);
    } catch (error) {
      const message = error.response?.data?.message || 'Could not create lead.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Add New Lead</h1>
          <p>Capture a new client inquiry and start tracking it.</p>
        </div>
      </div>
      <LeadForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Lead" />
    </div>
  );
};

export default AddLead;
