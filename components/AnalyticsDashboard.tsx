
import React, { useState, useEffect } from 'react';
import ChartComponent from './ChartComponent';
import { MOCK_CASES, VIOLATION_TYPE_COLORS } from '../constants';
import { Case, CaseStatus, ViolationType } from '../types';
import LoadingSpinner from './LoadingSpinner';

const AnalyticsDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<any>({});

  useEffect(() => {
    setLoading(true);
    // Simulate data processing delay
    const timer = setTimeout(() => {
      processAnalyticsData();
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const processAnalyticsData = () => {
    // Violation Trendlines (Monthly)
    const monthlyDataMap = new Map<string, Record<ViolationType, number>>();
    MOCK_CASES.forEach(c => {
      const month = new Date(c.createdAt).toLocaleString('en-US', { year: 'numeric', month: 'short' });
      if (!monthlyDataMap.has(month)) {
        const initialMonthData: Record<ViolationType, number> = {} as Record<ViolationType, number>;
        Object.values(ViolationType).forEach(vt => initialMonthData[vt] = 0);
        monthlyDataMap.set(month, initialMonthData);
      }
      c.violationTypes.forEach(vt => {
        const currentMonthData = monthlyDataMap.get(month)!;
        currentMonthData[vt]++;
      });
    });
    const monthlyTrendData = Array.from(monthlyDataMap.entries())
      .map(([month, violations]) => ({ month, ...violations }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

    // Hourly Patterns
    const hourlyData: Record<string, number> = {};
    for (let i = 0; i < 24; i++) {
      hourlyData[String(i).padStart(2, '0')] = 0;
    }
    MOCK_CASES.forEach(c => {
      const hour = new Date(c.createdAt).getHours();
      hourlyData[String(hour).padStart(2, '0')]++;
    });
    const hourlyPatternData = Object.entries(hourlyData).map(([hour, count]) => ({ hour: `${hour}:00`, count }));

    // Intersection Ranking
    const intersectionCounts: Record<string, number> = {};
    MOCK_CASES.forEach(c => {
      const placeName = c.location.placeName;
      intersectionCounts[placeName] = (intersectionCounts[placeName] || 0) + 1;
    });
    const intersectionRankingData = Object.entries(intersectionCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5

    // Violation Type Distribution (Pie Chart)
    const violationTypeDistribution: Record<ViolationType, number> = {} as Record<ViolationType, number>;
    Object.values(ViolationType).forEach(vt => violationTypeDistribution[vt] = 0);
    MOCK_CASES.forEach(c => {
      c.violationTypes.forEach(vt => {
        violationTypeDistribution[vt]++;
      });
    });
    const violationDistributionData = Object.entries(violationTypeDistribution)
      .map(([name, value]) => ({ name: (name as ViolationType).replace(/_/g, ' '), value }));

    // Cases by Status
    const statusCounts: Record<CaseStatus, number> = {} as Record<CaseStatus, number>;
    Object.values(CaseStatus).forEach(s => statusCounts[s] = 0);
    MOCK_CASES.forEach(c => {
      statusCounts[c.status]++;
    });
    const statusDistributionData = Object.entries(statusCounts)
      .map(([name, value]) => ({ name: (name as CaseStatus).replace(/_/g, ' '), value }));


    setAnalyticsData({
      monthlyTrendData,
      hourlyPatternData,
      intersectionRankingData,
      violationDistributionData,
      statusDistributionData,
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const lineKeys = Object.values(ViolationType).map(type => ({
    key: type,
    color: VIOLATION_TYPE_COLORS[type].replace('bg-', '#').replace('-500', '700'), // Convert Tailwind color to hex
  }));

  const pieColors = Object.values(VIOLATION_TYPE_COLORS).map(color => color.replace('bg-', '#').replace('-500', '700'));


  return (
    <div className="flex-1 p-6 bg-gray-900 text-white"> {/* Set root background and text color */}
      <h2 className="text-2xl font-bold text-white mb-6">Analytics Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ChartComponent
          title="Violation Trendlines (Monthly)"
          type="line"
          data={analyticsData.monthlyTrendData}
          dataKeyX="month"
          lineKeys={lineKeys}
        />
        <ChartComponent
          title="Hourly Violation Patterns"
          type="bar"
          data={analyticsData.hourlyPatternData}
          dataKeyX="hour"
          barKeys={[{ key: 'count', color: '#4c51bf' }]} // Indigo
        />
        <ChartComponent
          title="Top Intersections by Violations"
          type="bar"
          data={analyticsData.intersectionRankingData}
          dataKeyX="name"
          dataKeyY="count"
          barKeys={[{ key: 'count', color: '#2f855a' }]} // Green
        />
        <ChartComponent
          title="Violation Type Distribution"
          type="pie"
          data={analyticsData.violationDistributionData}
          pieDataKey="value"
          pieNameKey="name"
          colors={pieColors}
        />
        <ChartComponent
          title="Cases by Status"
          type="pie"
          data={analyticsData.statusDistributionData}
          pieDataKey="value"
          pieNameKey="name"
          // Custom colors for statuses if needed, otherwise default pieColors will cycle
        />
        {/* Placeholder for Heatmaps - would require a more complex map integration */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-xl h-80 flex items-center justify-center text-gray-500">
          <p>Heatmaps (requires advanced map integration)</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;