const Lead = require('../models/Lead');

// @desc    Aggregate dashboard summary cards + chart data
// @route   GET /api/dashboard/summary
// @access  Private
const getSummary = async (req, res, next) => {
  try {
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    const [
      totalLeads,
      newLeads,
      contactedLeads,
      convertedLeads,
      lostLeads,
      upcomingEvents,
      recentLeads,
    ] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'New' }),
      Lead.countDocuments({ status: 'Contacted' }),
      Lead.countDocuments({ status: 'Converted' }),
      Lead.countDocuments({ status: 'Lost' }),
      Lead.find({ eventDate: { $gte: now, $lte: thirtyDaysFromNow } })
        .sort({ eventDate: 1 })
        .limit(5),
      Lead.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.json({
      totalLeads,
      newLeads,
      contactedLeads,
      convertedLeads,
      lostLeads,
      upcomingEventsCount: await Lead.countDocuments({ eventDate: { $gte: now } }),
      upcomingEvents,
      recentLeads,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Aggregate analytics data for charts (monthly leads, conversion, event types, revenue)
// @route   GET /api/dashboard/analytics
// @access  Private
const getAnalytics = async (req, res, next) => {
  try {
    // Monthly leads for the current year
    const startOfYear = new Date(new Date().getFullYear(), 0, 1);
    const monthlyLeadsAgg = await Lead.aggregate([
      { $match: { createdAt: { $gte: startOfYear } } },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ];
    const monthlyLeads = monthNames.map((name, idx) => {
      const found = monthlyLeadsAgg.find((m) => m._id === idx + 1);
      return { month: name, count: found ? found.count : 0 };
    });

    // Status breakdown for the conversion pie chart
    const statusAgg = await Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    const statusOrder = ['New', 'Contacted', 'Converted', 'Lost'];
    const leadConversion = statusOrder.map((status) => {
      const found = statusAgg.find((s) => s._id === status);
      return { status, count: found ? found.count : 0 };
    });

    // Event type distribution
    const eventTypeAgg = await Lead.aggregate([
      { $group: { _id: '$eventType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const eventTypes = eventTypeAgg.map((e) => ({ type: e._id, count: e.count }));

    // Estimated revenue: sum of budgets for converted leads
    const revenueAgg = await Lead.aggregate([
      { $match: { status: 'Converted' } },
      { $group: { _id: null, total: { $sum: '$budget' } } },
    ]);
    const revenueEstimate = revenueAgg.length ? revenueAgg[0].total : 0;

    res.json({ monthlyLeads, leadConversion, eventTypes, revenueEstimate });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSummary, getAnalytics };
