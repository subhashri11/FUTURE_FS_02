import '../styles/SummaryCard.css';

const SummaryCard = ({ icon: Icon, label, value, tone = 'default' }) => {
  return (
    <div className={`summary-card tone-${tone} card`}>
      <div className="summary-card-icon">
        <Icon size={20} />
      </div>
      <div className="summary-card-text">
        <p className="summary-card-label">{label}</p>
        <h3 className="summary-card-value">{value}</h3>
      </div>
    </div>
  );
};

export default SummaryCard;
