import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ fullPage = false, label = 'Loading…' }) => {
  return (
    <div className={fullPage ? 'spinner-fullpage' : 'spinner-inline'}>
      <div className="spinner-ring" />
      {label && <span className="spinner-label">{label}</span>}
    </div>
  );
};

export default LoadingSpinner;
