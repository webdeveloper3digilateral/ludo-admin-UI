import { useState, useEffect, Fragment } from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import toast from 'react-hot-toast';
import { FaSearch, FaFilter, FaDownload, FaFileDownload, FaChevronDown, FaChevronUp, FaSyncAlt, FaCalendarAlt } from 'react-icons/fa';

const BASE_URL = import.meta.env.VITE_API_URL || "https://qrqvsrcm-4500.inc1.devtunnels.ms";

function Reports() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [activityTypes, setActivityTypes] = useState([]);
  const [expandedRows, setExpandedRows] = useState(new Set());

  // Filter states
  const [search, setSearch] = useState('');
  const [mrId, setMrId] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');


  const [filterMrId, setFilterMrId] = useState('');
  const [filterMrName, setFilterMrName] = useState('');
  const [filterHq, setFilterHq] = useState('');
  const [filterRegion, setFilterRegion] = useState('');
  const [filterZone, setFilterZone] = useState('');
  const [filterTeamName, setFilterTeamName] = useState('');
  const [filterDrName, setFilterDrName] = useState('');
  const [filterSpeciality, setFilterSpeciality] = useState('');
  const [filterMobNo, setFilterMobNo] = useState('');
  const [filterScCode, setFilterScCode] = useState('');
  const [filterBrandName, setFilterBrandName] = useState('');
  const [filterCampName, setFilterCampName] = useState('');
  const [filterActivityType, setFilterActivityType] = useState('');
  

  
  const user = JSON.parse(localStorage.getItem('user') || '{}');


  const ThFilter = ({ label, value, onChange, options }) => (
    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider whitespace-nowrap">
      <div>{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border px-2 py-1 rounded text-xs bg-white"
      >
        <option value="">All</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </th>
  );
  


  const getUnique = (rows, key) => {
    const set = new Set();
    rows.forEach(r => {
      if (r[key] !== null && r[key] !== undefined && r[key] !== "") {
        set.add(r[key]);
      }
    });
    return [...set];
  };
  

  const fetchUploads = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      

      const params = new URLSearchParams({
        adminId: user.id || '',
        // limit: limit.toString(),
        // offset: offset.toString(),
      });

      const mergedType = filterActivityType;
      if (mergedType) params.append("type", mergedType);

      if (search) params.append('search', search);
      // Use filterMrId if set, otherwise use mrId
      const finalMrId = filterMrId || mrId;
      if (finalMrId) params.append('mrId', finalMrId);
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);
      if (filterMrName) params.append("mrName", filterMrName);
      if (filterHq) params.append("hq", filterHq);
      if (filterRegion) params.append("region", filterRegion);
      if (filterZone) params.append("zone", filterZone);
      if (filterTeamName) params.append("teamName", filterTeamName);
      if (filterDrName) params.append("drName", filterDrName);
      if (filterSpeciality) params.append("speciality", filterSpeciality);
      if (filterMobNo) params.append("mobNo", filterMobNo);
      if (filterScCode) params.append("scCode", filterScCode);
      if (filterBrandName) params.append("brandName", filterBrandName);
      if (filterCampName) params.append("campName", filterCampName);





      const response = await axios.get(`${BASE_URL}/api/admin/uploads?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setUploads(response.data.data.uploads);
        setTotal(response.data.data.total);
      }
    } catch (error) {
      console.error('Error fetching uploads:', error);
      toast.error('Failed to fetch uploads data');
    } finally {
      setLoading(false);
    }
  };

  // Fetch activity types
  useEffect(() => {
    const fetchActivityTypes = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${BASE_URL}/api/admin/activity-types?isActive=true`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data.success) {
          const extracted = response.data.data?.activityTypes || [];
          setActivityTypes(extracted);
        }
      } catch (error) {
        console.error('Failed to fetch activity types:', error);
        // Don't show error toast, just log it
      }
    };

    fetchActivityTypes();
  }, []);

  useEffect(() => {
    fetchUploads();
  }, [
    search, 
    mrId, 
    dateFrom, 
    dateTo,
    filterMrId,
    filterMrName,
    filterHq,
    filterRegion,
    filterZone,
    filterTeamName,
    filterDrName,
    filterSpeciality,
    filterMobNo,
    filterScCode,
    filterBrandName,
    filterCampName,
    filterActivityType
  ]);

  const handlePageChange = (newOffset) => {
    setOffset(newOffset);
  };

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setOffset(0);
  };

  const clearFilters = () => {
    setSearch('');
    setMrId('');
    setDateFrom('');
    setDateTo('');
    setFilterMrId('');
    setFilterMrName('');
    setFilterHq('');
    setFilterRegion('');
    setFilterZone('');
    setFilterTeamName('');
    setFilterDrName('');
    setFilterSpeciality('');
    setFilterMobNo('');
    setFilterScCode('');
    setFilterBrandName('');
    setFilterCampName('');
    setFilterActivityType('');
    setOffset(0);
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(offset / limit) + 1;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-IN', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'prescription':
        return 'bg-blue-100 text-blue-800';
      case 'pob':
        return 'bg-purple-100 text-purple-800';
      case 'camp':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Helper function to parse activitySpecificDetails JSON
  const parseActivityDetails = (activitySpecificDetails) => {
    if (!activitySpecificDetails) return {};
    try {
      if (typeof activitySpecificDetails === 'string') {
        return JSON.parse(activitySpecificDetails);
      }
      return activitySpecificDetails;
    } catch (error) {
      console.error('Error parsing activitySpecificDetails:', error);
      return {};
    }
  };

  // Helper function to format field label (convert camelCase to Title Case)
  const formatFieldLabel = (fieldName) => {
    return fieldName
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  // Helper function to get activity-specific fields dynamically
  const getActivityFields = (upload) => {
    const details = parseActivityDetails(upload.activitySpecificDetails);
    return {
      brandName: details.brandName || details.brand || '',
      campName: details.campName || details.camp || '',
      activityType: upload.type || '',
      ...details
    };
  };

  // Get all dynamic fields from activitySpecificDetails (excluding common fields already shown)
  const getDynamicActivityFields = (upload) => {
    const details = parseActivityDetails(upload.activitySpecificDetails);
    if (!details || Object.keys(details).length === 0) return [];

    // Fields already shown in the table - skip these
    const skipFields = new Set([
      'brandName',
      'brand',
      'campName',
      'camp',
      'brandId',
      'campId',
      'drName',
      'scCode',
      'speciality',
      'mobNo',
      'type',
    ]);

    // Get activity type definition to know which fields to show
    const uploadType = upload.type?.toLowerCase() ?? '';
    const activityType = activityTypes.find(
      (at) => at.typeName?.toLowerCase() === uploadType
    );

    const activityFields = activityType?.activitySpecificFields || [];
    const fieldNames = new Set(activityFields.map(f => f.fieldName));

    // Return all fields from activitySpecificDetails that are:
    // 1. Not in skipFields
    // 2. Either in activityFields definition OR just present in details (for backward compatibility)
    return Object.keys(details)
      .filter(key => {
        if (skipFields.has(key)) return false;
        // If we have activityFields definition, only show defined fields
        // Otherwise, show all fields (backward compatibility)
        if (activityFields.length > 0) {
          return fieldNames.has(key);
        }
        return true;
      })
      .map(key => ({
        fieldName: key,
        label: formatFieldLabel(key),
        value: details[key] !== null && details[key] !== undefined && details[key] !== '' 
          ? String(details[key]) 
          : '—'
      }));
  };

  const toggleRowExpansion = (uploadId) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(uploadId)) {
      newExpanded.delete(uploadId);
    } else {
      newExpanded.add(uploadId);
    }
    setExpandedRows(newExpanded);
  };

  // Helper function to get download URL
  const getDownloadUrl = (uploadId, adminId) => {
    return `${BASE_URL}/api/admin/uploads/${uploadId}/download?adminId=${adminId}`;
  };

  // Handle refresh - clears all filters
  const handleRefresh = () => {
    clearFilters();
  };

  // Handle Excel download
  const handleDownloadExcel = async () => {
    try {
      toast.loading('Preparing Excel file...', { id: 'excel-download' });
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');

      const params = new URLSearchParams({
        adminId: user.id || '',
        limit: '10000', // Get all records for export
        offset: '0',
      });

      const mergedType = filterActivityType;
      if (mergedType) params.append("type", mergedType);
      if (search) params.append('search', search);
      const finalMrId = filterMrId || mrId;
      if (finalMrId) params.append('mrId', finalMrId);
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);
      if (filterMrName) params.append("mrName", filterMrName);
      if (filterHq) params.append("hq", filterHq);
      if (filterRegion) params.append("region", filterRegion);
      if (filterZone) params.append("zone", filterZone);
      if (filterTeamName) params.append("teamName", filterTeamName);
      if (filterDrName) params.append("drName", filterDrName);
      if (filterSpeciality) params.append("speciality", filterSpeciality);
      if (filterMobNo) params.append("mobNo", filterMobNo);
      if (filterScCode) params.append("scCode", filterScCode);
      if (filterBrandName) params.append("brandName", filterBrandName);
      if (filterCampName) params.append("campName", filterCampName);

      const response = await axios.get(`${BASE_URL}/api/admin/uploads?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success && response.data.data.uploads) {
        // Convert to CSV (simple implementation)
        const uploads = response.data.data.uploads;
        const headers = [
          'SR.NO', 'MR ID', 'MR NAME', 'HQ', 'REGION', 'ZONE', 'TEAM NAME',
          'DOCTOR NAME', 'SPECIALITY', 'MOBILE NUMBER', 'SC CODE',
          'ACTIVITY TYPE', 'BRAND NAME', 'CAMP NAME', 'POINTS', 'DICE ROLL',
          'APPROVAL STATUS', 'UPLOAD DATE', 'UPLOAD TIME'
        ];

        const rows = uploads.map((upload, index) => {
          const activityFields = getActivityFields(upload);
          return [
            index + 1,
            upload.mrId || '',
            upload.mrName || '',
            upload.hq || '',
            upload.region || '',
            upload.zone || '',
            upload.teamName || '',
            upload.drName || '',
            upload.speciality || '',
            upload.mobNo || '',
            upload.scCode || '',
            activityFields.activityType || '',
            activityFields.brandName || '',
            activityFields.campName || '',
            upload.points || 0,
            upload.diceRollBalance || 0,
            upload.status || '',
            formatDate(upload.dateOfUpload),
            upload.timeOfUpload || ''
          ];
        });

        const csvContent = [
          headers.join(','),
          ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        ].join('\n');

        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `reports_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        toast.success('File downloaded successfully', { id: 'excel-download' });
      } else {
        toast.error('No data to export', { id: 'excel-download' });
      }
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error('Failed to download file', { id: 'excel-download' });
    }
  };

  // Format date for display (dd-mm-yyyy)
  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  };

  return (
    <Layout>
      <div className="space-y-4 p-4 rounded-xl bg-white border-2 border-pink-300">
        {/* Filters - Sticky */}
        <div className="sticky top-0 z-30 bg-white rounded-lg shadow-sm border-2 border-pink-300 p-4">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[300px]">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search MRID, MR Name, Doctor Name, Customer Code, Team Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>

            {/* Refresh Icon */}
            <button
              onClick={handleRefresh}
              className="p-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
              title="Refresh"
            >
              <FaSyncAlt className="text-slate-600" />
            </button>

            {/* Date From Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-slate-700 whitespace-nowrap">From</label>
              <div className="relative">
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                {/* <FaCalendarAlt className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" /> */}
              </div>
            </div>

            {/* Date To Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-slate-700 whitespace-nowrap">To</label>
              <div className="relative">
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                {/* <FaCalendarAlt className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" /> */}
              </div>
            </div>

            {/* Download Excel Button */}
            <button
              onClick={handleDownloadExcel}
              className="px-6 py-2.5 rounded-lg text-white font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all shadow-md hover:shadow-lg whitespace-nowrap"
            >
              Download Excel
            </button>
          </div>
        </div>

        {/* Results Summary */}
        {/* <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <span>Showing {uploads.length} of {total} uploads</span>
            <div className="flex items-center gap-3">
              <span className="text-slate-700">Items per page:</span>
              <select
                value={limit}
                onChange={(e) => handleLimitChange(parseInt(e.target.value))}
                className="px-3 py-1.5 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-700"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>
        </div> */}

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
              <span className="ml-2 text-slate-600">Loading uploads...</span>
            </div>
          ) : uploads.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500">No uploads found matching your criteria.</p>
            </div>
          ) : (
            <div className="overflow-x-auto max-h-[calc(100vh-250px)] overflow-y-auto">
              <table className="w-full min-w-[1400px]">
              <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-20">
  <tr>

    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider sticky left-0 bg-slate-50 z-30 whitespace-nowrap">
      SR.NO
    </th>

    <ThFilter
      label="MR ID"
      value={filterMrId}
      onChange={setFilterMrId}
      options={getUnique(uploads, 'mrId')}
    />

    <ThFilter
      label="MR NAME"
      value={filterMrName}
      onChange={setFilterMrName}
      options={getUnique(uploads, 'mrName')}
    />

    <ThFilter
      label="HQ"
      value={filterHq}
      onChange={setFilterHq}
      options={getUnique(uploads, 'hq')}
    />

    <ThFilter
      label="REGION"
      value={filterRegion}
      onChange={setFilterRegion}
      options={getUnique(uploads, 'region')}
    />

    <ThFilter
      label="ZONE"
      value={filterZone}
      onChange={setFilterZone}
      options={getUnique(uploads, 'zone')}
    />

    <ThFilter
      label="TEAM NAME"
      value={filterTeamName}
      onChange={setFilterTeamName}
      options={getUnique(uploads, 'teamName')}
    />

    <ThFilter
      label="DOCTOR NAME"
      value={filterDrName}
      onChange={setFilterDrName}
      options={getUnique(uploads, 'drName')}
    />

    <ThFilter
      label="SPECIALITY"
      value={filterSpeciality}
      onChange={setFilterSpeciality}
      options={getUnique(uploads, 'speciality')}
    />

    <ThFilter
      label="MOBILE"
      value={filterMobNo}
      onChange={setFilterMobNo}
      options={getUnique(uploads, 'mobNo')}
    />

    <ThFilter
      label="SC CODE"
      value={filterScCode}
      onChange={setFilterScCode}
      options={getUnique(uploads, 'scCode')}
    />

<ThFilter
      label="ACTIVITY TYPE"
      value={filterActivityType}
      onChange={setFilterActivityType}
      options={activityTypes.map(at => at.typeName)}
    />

    <ThFilter
      label="BRAND"
      value={filterBrandName}
      onChange={setFilterBrandName}
      options={getUnique(uploads.map(u => {
        const details = parseActivityDetails(u.activitySpecificDetails);
        return { brandName: details.brandName || details.brand || u.brandName || '' };
      }), 'brandName')}
    />

    <ThFilter
      label="CAMP"
      value={filterCampName}
      onChange={setFilterCampName}
      options={getUnique(uploads.map(u => {
        const details = parseActivityDetails(u.activitySpecificDetails);
        return { campName: details.campName || details.camp || u.campName || '' };
      }), 'campName')}
    />

    <th>POINTS</th>
    <th>DICE</th>
    <th>STATUS</th>
    <th>DATE</th>
    <th>TIME</th>
    <th>DOWNLOAD</th>
    <th>DETAILS</th>

  </tr>
</thead>

                <tbody className="bg-white divide-y divide-slate-200">
                  {uploads.map((upload, index) => {
                    const activityFields = getActivityFields(upload);
                    const downloadUrl = getDownloadUrl(upload.id, user.id);
                    const dynamicFields = getDynamicActivityFields(upload);
                    const isExpanded = expandedRows.has(upload.id);
                    const hasActivityDetails = dynamicFields.length > 0;
                    return (
                      <Fragment key={upload.id}>
                        <tr className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900 sticky left-0 bg-white z-10">
                          {index + 1}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.mrId || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.mrName || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.hq || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.region || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.zone || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.teamName || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.drName || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.speciality || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.mobNo || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.scCode || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900 capitalize">
                          {activityFields.activityType || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {activityFields.brandName || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {activityFields.campName || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-slate-900">
                          {upload.points || 0}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.diceRollBalance || 0}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(upload.status)}`}>
                            {upload.status || 'N/A'}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {formatDate(upload.dateOfUpload)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-900">
                          {upload.timeOfUpload || 'N/A'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {downloadUrl ? (
                            <a
                              href={downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                              <FaFileDownload className="text-xs" />
                              
                            </a>
                          ) : (
                            <span className="text-sm text-slate-400">N/A</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {hasActivityDetails ? (
                            <button
                              onClick={() => toggleRowExpansion(upload.id)}
                              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                              {isExpanded ? (
                                <>
                                  <FaChevronUp className="text-xs" />
                                  Hide
                                </>
                              ) : (
                                <>
                                  <FaChevronDown className="text-xs" />
                                  Show
                                </>
                              )}
                            </button>
                          ) : (
                            <span className="text-sm text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                      {isExpanded && hasActivityDetails && (
                        <tr key={`${upload.id}-details`} className="bg-slate-50">
                          <td colSpan={21} className="px-4 py-4">
                            <div className="bg-white rounded-lg border border-slate-200 p-4">
                              <h4 className="text-sm font-semibold text-slate-900 mb-3">
                                Activity Specific Details
                              </h4>
                              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                {dynamicFields.map((field) => (
                                  <div key={field.fieldName} className="flex flex-col">
                                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
                                      {field.label}
                                    </span>
                                    <span className="text-sm text-slate-900">
                                      {field.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {/* {totalPages > 1 && (
          <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(Math.max(0, offset - limit))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm font-medium border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 transition-colors"
                >
                  Previous
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                  if (pageNum > totalPages) return null;

                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange((pageNum - 1) * limit)}
                      className={`px-4 py-2 text-sm font-medium border rounded-md transition-colors ${
                        pageNum === currentPage
                          ? 'bg-indigo-500 text-white border-indigo-500'
                          : 'border-slate-300 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(Math.min((totalPages - 1) * limit, offset + limit))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm font-medium border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </Layout>
  );
}

export default Reports;
