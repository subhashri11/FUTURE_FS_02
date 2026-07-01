import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { LuUsers, LuUserPlus, LuPhoneCall, LuCircleCheckBig, LuCalendarClock } from 'react-icons/lu';
import dashboardService from '../services/dashboardService';
import SummaryCard from '../components/SummaryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import { formatDate, formatCurrency } from '../utils/format';
import '../styles/Dashboard.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryData, analyticsData] = await Promise.all([
          dashboardService.getSummary(),
          dashboardService.getAnalytics(),
        ]);
        setSummary(summaryData);
        setAnalytics(analyticsData);
      } catch (err) {
        setError('Could not load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingSpinner fullPage label="Loading dashboard…" />;

  if (error) {
    return (
      <div className="empty-state card">
        <h3>Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  const barData = {
    labels: analytics.monthlyLeads.map((m) => m.month),
    datasets: [
      {
        label: 'Leads',
        data: analytics.monthlyLeads.map((m) => m.count),
        backgroundColor: '#C89B6D',
        borderRadius: 6,
        maxBarThickness: 28,
      },
    ],
  };

  const pieData = {
    labels: analytics.leadConversion.map((s) => s.status),
    datasets: [
      {
        data: analytics.leadConversion.map((s) => s.count),
        backgroundColor: ['#9CB8D9', '#D9A441', '#8FAE8E', '#C96B5C'],
        borderColor: '#FFFDF8',
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#6B6B6B', font: { size: 11 } } },
      y: { grid: { color: '#E6DDD1' }, ticks: { color: '#6B6B6B', font: { size: 11 } }, beginAtZero: true },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#3E3E3E', font: { size: 12 }, padding: 16 } },
    },
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Welcome back</h1>
          <p>Here's what's happening with your leads today.</p>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard icon={LuUsers} label="Total Leads" value={summary.totalLeads} tone="default" />
        <SummaryCard icon={LuUserPlus} label="New Leads" value={summary.newLeads} tone="accent" />
        <SummaryCard icon={LuPhoneCall} label="Contacted" value={summary.contactedLeads} tone="warning" />
        <SummaryCard icon={LuCircleCheckBig} label="Converted" value={summary.convertedLeads} tone="success" />
        <SummaryCard icon={LuCalendarClock} label="Upcoming Events" value={summary.upcomingEventsCount} tone="default" />
      </div>

      <div className="dashboard-charts">
        <div className="card chart-card">
          <h3>Monthly Leads</h3>
          <div className="chart-wrap">
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>
        <div className="card chart-card">
          <h3>Lead Conversion</h3>
          <div className="chart-wrap">
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
      </div>

      <div className="dashboard-bottom">
        <div className="card recent-leads-card">
          <div className="card-section-header">
            <h3>Recent Leads</h3>
            <Link to="/leads" className="card-link">View all</Link>
          </div>
          {summary.recentLeads.length === 0 ? (
            <div className="empty-state">
              <h3>No leads yet</h3>
              <p>New leads you add will show up here.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Event</th>
                    <th>Status</th>
                    <th>Added</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.recentLeads.map((lead) => (
                    <tr key={lead._id}>
                      <td>
                        <Link to={`/leads/${lead._id}`} className="table-link">{lead.clientName}</Link>
                      </td>
                      <td>{lead.eventType}</td>
                      <td><StatusBadge status={lead.status} /></td>
                      <td>{formatDate(lead.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card upcoming-events-card">
          <div className="card-section-header">
            <h3>Upcoming Events</h3>
          </div>
          {summary.upcomingEvents.length === 0 ? (
            <div className="empty-state">
              <h3>Nothing on the horizon</h3>
              <p>Events in the next 30 days will appear here.</p>
            </div>
          ) : (
            <ul className="upcoming-list">
              {summary.upcomingEvents.map((lead) => (
                <li key={lead._id}>
                  <Link to={`/leads/${lead._id}`}>
                    <div className="upcoming-date">
                      <span className="upcoming-day">{new Date(lead.eventDate).getDate()}</span>
                      <span className="upcoming-month">
                        {new Date(lead.eventDate).toLocaleDateString('en-US', { month: 'short' })}
                      </span>
                    </div>
                    <div className="upcoming-details">
                      <p className="upcoming-client">{lead.clientName}</p>
                      <p className="upcoming-meta">{lead.eventType} · {formatCurrency(lead.budget)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {analytics.revenueEstimate > 0 && (
        <div className="card revenue-banner">
          <div>
            <p className="revenue-label">Estimated Revenue from Converted Leads</p>
            <h2>{formatCurrency(analytics.revenueEstimate)}</h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
